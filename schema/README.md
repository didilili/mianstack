# 内容结构

返回：[项目介绍](../README.md) · [内容索引](../INDEX.md) · [贡献指南](../CONTRIBUTING.md) · [维护说明](../MAINTAINING.md)

公开内容和索引都在当前仓库中维护。JSON 文件使用 UTF-8；Markdown 文件以一段 JSON frontmatter 开头，换行统一为 LF。

[`content.schema.json`](./content.schema.json) 是公开内容字段结构、必填项、格式、固定值、固定中文显示和分组元数据的唯一事实来源。本说明只解释字段语义和公开内容之间的引用，不另行复制固定值。`scripts/lib/content.mjs` 先执行 schema 校验，再校验分类、题号别名、整理者和题集署名范围等引用，并生成面经元数据摘要；本仓库可独立加载和验证，无需网站仓库。

题目与来源的映射、追问顺序、题族、题目间关系和题集分段由网站单独维护，不属于公开加载结果。公开加载器不为这些数据返回空数组或零来源数；公开 schema 也不接受题目的 `relations` 或题集条目的 `matches`、`presentation` 字段。

首次检出后安装依赖，再验证当前全部数据：

```sh
npm ci
npm run validate
```

## 全局规则

- 题目和题集的文件名使用 ID，例如 `Q-0001.md` 和 `COL-*.json`。面经文件名保留归档编号的平台前缀和流水号，年份取 `publishedAt` 的首发年份。缺少 `publishedAt` 时使用归档编号里的年份。
- 面经归档编号的流水号按编号内的年份由所有来源共用。例如牛客使用到 `MJ-NC-2026-0508` 后，小红书从 `MJ-XHS-2026-0509` 继续。两处面经目录中的文件名也须唯一。
- 已使用的题号、面经编号和题集编号不得重排或复用。合并题目时保留别名，删除时同步处理已有引用。
- 所有 ID 必须唯一；引用必须指向现有记录。
- 生成文件只包括 `INDEX.md` 和 `indexes/*.md`，不要手工修改。
- 题集保存原题标题、公开地址、署名和必要的条目说明，不保存第三方答案或完整正文。
- 下表说明字段用途；字段的固定中文名称由 schema 中相应属性的 `title` 定义，固定值由 `$defs` 定义，Web 不另建一份常量表。

## 题目 `questions/Q-*.md`

| 字段           | 固定中文名称 | 类型     | 约束                                      |
| -------------- | ------------ | -------- | ----------------------------------------- |
| `id`           | 题目编号     | string   | 与文件名一致，格式 `Q-` 加至少四位数字    |
| `title`        | 标准题目     | string   | 整理后的标准问法                          |
| `category`     | 知识分类     | string   | 必须是 `categories.json` 中的现有分类编号 |
| `topic`        | 知识专题     | string   | 必须属于当前知识分类                      |
| `type`         | 问题类型     | enum     | 取值见 schema 的 `questionType`           |
| `level`        | 技术难度     | enum     | 取值见 schema 的 `questionLevel`          |
| `priority`     | 准备优先级   | enum     | 取值见 schema 的 `questionPriority`       |
| `focus`        | 考查重点     | string   | 说明这道题主要考查的边界                  |
| `note`         | 整理备注     | string   | 可选；有维护说明时填写，不作为参考答案    |
| `aliases`      | 相关关键词   | string[] | 可选；有别名或搜索词时填写                |
| `formatTags`   | 问法形式标签 | string[] | 可选；有标签时填写                        |
| `contextTags`  | 场景标签     | string[] | 可选；有标签时填写                        |
| `answerStatus` | 答案状态     | enum     | 取值和显示见 schema 的 `answerStatus`     |
| `updatedAt`    | 更新时间     | date     | `YYYY-MM-DD`                              |

可选字段没有内容时直接省略，不写空字符串或空数组；schema 会拒绝“字段存在但内容为空”的写法。统一加载器会为调用方补成 `note: ""` 和空数组，因此源文件保持简洁，消费端仍获得稳定结构。

题目的 `roleFamilies`、`familyId`、来源统计和题目关系不属于 frontmatter，公开加载器不生成这些字段。

`answerStatus` 的取值、固定中文显示和“已有完整答案”分组统一定义在 schema 的 `answerStatus` 中。frontmatter 之后的 Markdown 正文固定称为“参考答案”；属于 schema `answered` 分组的状态必须有非空正文。来源材料中的作者回答不能直接当作面栈参考答案。

## 面经 `interviews/MJ-*.md`

frontmatter 保存来源身份和检索元数据，正文保存当前已收录的来源材料。

| 字段                | 固定中文名称   | 类型     | 约束                                                                                         |
| ------------------- | -------------- | -------- | -------------------------------------------------------------------------------------------- |
| `id`                | 归档编号       | string   | 格式为 `MJ-NC-YYYY-NNNN` 或 `MJ-XHS-YYYY-NNNN`。网页地址和题目关系使用此编号，编号归档后固定 |
| `title`             | 整理标题       | string   | 归档使用的结构化标题；Web 可根据结构化字段生成读者标题                                       |
| `originalTitle`     | 原帖标题       | string   | 可为空                                                                                       |
| `contexts`          | 公司与岗位记录 | object[] | 每项使用下表字段                                                                             |
| `publishedAt`       | 发布时间       | datetime | 可选；日期可带时分秒                                                                         |
| `lastCheckedAt`     | 最近回源日期   | date     | 可选；实际核对来源的日期，`YYYY-MM-DD`；没有核验记录时省略                                   |
| `publicationRegion` | 发布地         | string   | 可选；只表示内容发布地区                                                                     |
| `author`            | 作者           | string   | 来源署名                                                                                     |
| `authorUrl`         | 作者主页       | URL      | 可选；原帖作者在来源平台的账号主页，用于区分同名作者                                         |
| `url`               | 原帖链接       | URL      | 必须是 HTTP(S) 地址                                                                          |
| `contentType`       | 内容类型       | enum     | 取值见 schema 的 `interviewContentType`                                                      |
| `result`            | 面试结果       | string   | 可选；有内容时填写                                                                           |
| `sourceStatus`      | 来源状态       | enum     | 取值见 schema 的 `interviewSourceStatus`；只描述来源材料的可用性                             |
| `statusReason`      | 状态原因       | enum     | 可选；记录不可用、重复或待核实的明确原因                                                     |
| `curationStatus`    | 整理状态       | enum     | 取值见 schema 的 `interviewCurationStatus`；只描述内容整理进度                               |
| `curationNote`      | 整理说明       | string   | 可为空；补充影响理解的来源差异、内容缺失或冲突                                               |
| `updatedAt`         | 更新时间       | date     | `YYYY-MM-DD`                                                                                 |

统一加载器还会根据 `contexts[]` 返回以下派生摘要。它们不属于 frontmatter，禁止人工写入：

| 派生字段         | 类型     | 生成规则                                                        |
| ---------------- | -------- | --------------------------------------------------------------- |
| `company`        | string   | `contexts[].company` 去重后以 `、` 连接；为空时返回“公司未注明” |
| `business`       | string   | `contexts[].business` 去重后以 `；` 连接                        |
| `role`           | string   | `contexts[].role` 去重后以 `、` 连接；为空时返回“岗位无法判断”  |
| `roleFamilies`   | string[] | `contexts[].roleFamily` 去重聚合                                |
| `roleDirections` | string[] | `contexts[].roleDirections` 去重聚合                            |
| `jobNature`      | string   | `contexts[].jobNature` 去重后以 `、` 连接                       |
| `recruitment`    | string   | `contexts[].recruitment` 去重后以 `、` 连接                     |
| `batches`        | string[] | `contexts[].batches` 去重聚合                                   |
| `rounds`         | string[] | `contexts[].rounds` 去重聚合                                    |
| `base`           | string   | `contexts[].base` 去重后以 `、` 连接                            |

面经状态和内容类型的固定值分别见 schema 的 `interviewContentType`、`interviewSourceStatus`、`interviewStatusReason` 和 `interviewCurationStatus`。

`sourceStatus` 和 `curationStatus` 是两个独立维度。例如来源可以是“完整可用”，但内容整理仍处于“部分整理”；来源重复、原文不足或真实性待核等结论放入 `statusReason`，不要再混入两个状态字段。

原帖本身没有写出具体题干，不等于归档正文缺失；能完整核对原帖时，`curationNote` 只补充整篇材料的必要说明，正文保留来源原有的题意与条件。`lastCheckedAt` 与 `updatedAt` 分别记录回源核对和内容修改，不能相互推算；未填写的 `lastCheckedAt` 在加载结果中为空字符串。

`contexts[]` 的字段：

| 字段                  | 固定中文名称   | 类型     | 约束                                             |
| --------------------- | -------------- | -------- | ------------------------------------------------ |
| `company`             | 所属公司       | string   | 当前记录对应的公司或组织；名称缺失填“公司未注明” |
| `business`            | 业务方向       | string   | 可选；有内容时填写                               |
| `department`          | 部门           | string   | 可选；有内容时填写                               |
| `roleFamily`          | 岗位分类       | string   | 可选；主职能单值，取值见 schema 的 `roleFamily`  |
| `jobGroup`            | 一级岗位组标识 | enum     | 可选；取值见 schema 的 `jobGroup`                |
| `role`                | 岗位名称       | string   | 可为空                                           |
| `roleMethod`          | 岗位判定方式   | enum     | 取值见 schema 的 `roleMethod`                    |
| `roleConfidence`      | 岗位置信度     | enum     | 可选；取值见 schema 的 `roleConfidence`          |
| `roleDirections`      | 标准化技术方向 | string[] | 可选；受控多值，取值见 schema 的 `roleDirection` |
| `technicalDirections` | 来源技术标签   | string[] | 可选；保留来源中的技术词，不作为受控枚举         |
| `jobNature`           | 岗位类型       | enum     | 可选；取值见 schema 的 `jobNature`               |
| `recruitment`         | 招聘类型       | enum     | 可选；取值见 schema 的 `recruitment`             |
| `batches`             | 招聘批次       | enum[]   | 可选；取值见 schema 的 `batch`                   |
| `rounds`              | 面试阶段       | enum[]   | 可选；取值见 schema 的 `round`                   |
| `stages`              | 面试环节       | enum[]   | 可选；取值见 schema 的 `interviewStage`          |
| `base`                | 工作地点       | string   | 可选；有内容时填写                               |

加载器根据 schema 中 `roleMethod` 的分组自动生成 `contexts[].roleInferred`，frontmatter 不重复保存该字段：`原文明示`、`职责支持` 和 `资料不足` 对应 `false`；`面试内容推测`、`标题与索引推断` 和 `职责推断` 对应 `true`，并填写高、中或低置信度。`职责支持` 表示来源正文直接说明了岗位职责，足以规范化岗位名称；`职责推断` 表示仅能根据职责线索推测岗位。`资料不足` 的置信度固定为 `不可判定`。

`roleMethod` 为 `资料不足` 时，`role` 必须为空字符串，并省略 `roleFamily`；有依据的技术方向仍可保留。来源已明确但宽泛的岗位名不属于岗位未知：保留该名称及 `原文明示`，主职能证据不足时只省略 `roleFamily`。

`jobGroup` 用于一级岗位导航，填写稳定标识，展示文案由消费端提供。它与同一场次的岗位名称、主职能和技术方向并存。无法确定分组时省略，加载器保留这一缺失状态。

面经的 `publishedAt`、`publicationRegion`、`result`、`statusReason` 及 `contexts[]` 中的可选字段没有内容时直接省略，不写空字符串或空数组。除 `jobGroup` 外，统一加载器补全相应空值，消费端保持稳定结构；推断岗位仍必须填写符合要求的置信度。

`contexts` 是公司、岗位、轮次等组合关系的唯一权威数据。即使只有一条公司与岗位记录，也保留一个 `contexts[]` 项，避免单条与多条记录采用两套结构。供展示与检索使用的顶层摘要只由统一加载器动态生成，不在 Markdown 中重复保存。

公司名称缺失的统一值及兼容别名定义于 schema 的 `$defs.companyName` 元数据；共享识别函数位于 `scripts/lib/company-names.mjs`。归档字段只使用统一值，兼容别名用于检索与旧链接，不表示一家真实公司。城市、业务和已知组织范围保留在对应场景中。

frontmatter 之后的 Markdown 正文固定称为“来源正文”。

原帖正文能够完整核验时，来源正文使用统一章节：`## 原帖正文` 为必需章节；只有确有内容时才增加 `## 有价值评论`。原帖图片文件、远程图片链接和 `## 图片` 章节不进入 corpus；图片含有正文之外的有效面试信息时，只把对照原图核验后的文字保存进 `## 原帖正文`，需要区分出处时在引用外简短标明。为兼容已经公开的原帖定位链接，可以在正文前保留一个 `<a id="…"></a>` 锚点。不要把采集页码、编辑摘要、迁移说明或空占位章节写入内容文件。

上述章节检查同时适用于牛客和小红书。“完整可用”与“部分可用”的来源必须保留非空的原帖正文；空引用行不算正文。确实没有取得原文时使用“不可用”，在 `statusReason` 记录原因；`curationNote` 可补充必要的材料缺口，没有额外说明时留空，不用占位文字冒充原文。所有要求非空的字符串至少包含一个非空白字符。

来源正文应保留署名和原始链接；来源要求与反馈方式见[贡献指南](../CONTRIBUTING.md#sources-and-attribution)，许可范围见[贡献许可](../CONTRIBUTING.md#contribution-license)。

## 知识分类 `categories.json`

| 字段          | 固定中文名称 | 类型     | 约束                                  |
| ------------- | ------------ | -------- | ------------------------------------- |
| `id`          | 分类编号     | string   | 安全的机器 ID；不能使用生成索引保留名 |
| `title`       | 分类名称     | string   | Web 展示的知识分类名称                |
| `description` | 分类说明     | string   | 说明分类范围                          |
| `topics`      | 知识专题     | string[] | 分类内不得重复                        |

`priority`、`interviews` 和 `collections` 是生成索引保留名，不能作为分类编号。

## 题号别名 `aliases.json`

| 字段     | 固定中文名称 | 类型   | 约束             |
| -------- | ------------ | ------ | ---------------- |
| `from`   | 停用题目编号 | string | 不能仍是活动题目 |
| `to`     | 现用题目编号 | string | 必须指向现有题目 |
| `reason` | 合并原因     | string | 说明题号归并依据 |

别名不能重复或形成环。

## 公开题集

### 整理者 `publishers.json`

| 字段                 | 固定中文名称          | 类型   | 约束                                                                        |
| -------------------- | --------------------- | ------ | --------------------------------------------------------------------------- |
| `id`                 | 整理者编号            | string | 格式 `PUB-*`                                                                |
| `name`               | 整理者名称            | string | Web 展示名称                                                                |
| `handle`             | 作者英文标识          | string | 可选；单路径段格式见 schema，跨作者不区分大小写唯一，URL 保留原大小写       |
| `nickname`           | 昵称                  | string | 可选；整理者公开使用的非空昵称                                              |
| `bio`                | 作者简介              | string | 可选；非空的作者或组织简介                                                  |
| `type`               | 整理者类型            | enum   | 取值和显示见 schema 的 `publisherType`                                      |
| `githubHomepage`     | GitHub 作者或组织主页 | URL    | 可选；规范 HTTPS GitHub 主页，格式约束见 schema                             |
| `githubRepositories` | GitHub 题集仓库主页   | URL[]  | 可选；非空、去重的规范 GitHub 仓库主页，格式约束见 schema；无已知仓库时省略 |
| `homepage`           | 其他网站或社交主页    | URL    | 可选；HTTP(S) 地址，GitHub 主页使用 `githubHomepage`                        |
| `avatarUrl`          | 头像地址              | URL    | 可选；使用整理者公开提供的头像                                              |
| `updatedAt`          | 更新时间              | date   | `YYYY-MM-DD`                                                                |

`type` 的取值和固定中文显示统一定义在 schema 的 `publisherType` 中。

### 面试题集 `collections/*.json`

| 字段                | 固定中文名称   | 类型     | 约束                                      |
| ------------------- | -------------- | -------- | ----------------------------------------- |
| `id`                | 题集编号       | string   | 与文件名一致，格式 `COL-*`                |
| `publisherId`       | 整理者编号     | string   | 必须指向 `publishers.json` 中的现有整理者 |
| `title`             | 题集名称       | string   | Web 展示标题                              |
| `readingUrl`        | 面栈阅读链接   | URL      | 可选；根据题集 ID 自动生成                |
| `sourceUrl`         | 原题集链接     | URL      | 必须是 HTTP(S) 地址                       |
| `sourceAttribution` | 来源署名       | object   | 可选；署名、角色、适用范围及其链接        |
| `sourceKind`        | 题集类型       | enum     | 取值见 schema 的 `collectionKind`         |
| `access`            | 访问范围       | enum     | 取值和显示见 schema 的 `collectionAccess` |
| `declaredItemCount` | 原页面标注题数 | integer  | 可选的非负整数；可与当前收录数不同        |
| `capturedAt`        | 收录日期       | date     | `YYYY-MM-DD`                              |
| `lastCheckedAt`     | 最近复核日期   | date     | `YYYY-MM-DD`                              |
| `verification`      | 来源核验方式   | enum     | 取值见 schema 的 `collectionVerification` |
| `sourceClaim`       | 来源声明       | string   | 记录发布者声明及本站核验边界              |
| `coverage`          | 覆盖方向       | string[] | 可选；非空、无重复，引用现有知识分类 ID   |
| `items`             | 题集条目       | object[] | 按原题顺序保存                            |

`readingUrl` 指向本站题集阅读页，例如 `https://mianstack.com/collection/col-agentguide-ext-xhs-1497-rag`；`sourceUrl` 继续指向第三方原题集。该可选字段由生成流程补齐，兼容缺少该字段的旧记录。

`sourceAttribution.name` 必填且非空，只保存人名或品牌名；`url` 为可选 HTTP(S) 链接。可选的 `role` 取值和中文名称统一定义在 schema 的 `collectionAttributionRole` 中，区分原文作者、题目来源、整理与回答。可选的 `scope` 为非空的读者范围说明；`itemIds` 如提供，必须是非空、无重复且仅引用本题集条目的数组，省略时适用于全题集。只有 `name` 或 `name`、`url` 的旧署名对象继续有效。来源署名与题集的收录整理者区分。

`items[]` 的字段：

| 字段            | 固定中文名称 | 类型   | 约束                                       |
| --------------- | ------------ | ------ | ------------------------------------------ |
| `id`            | 题集条目编号 | string | 格式为题集编号加三位序号                   |
| `originalTitle` | 原题标题     | string | 保留来源中的题目标题                       |
| `sourceUrl`     | 原题链接     | URL    | 必须是 HTTP(S) 地址                        |
| `reviewStatus`  | 条目审核状态 | enum   | 取值见 schema 的 `collectionReviewStatus`  |
| `reviewNote`    | 题目补充说明 | string | 可选；说明题意缺口、适用范围或技术注意事项 |

`items[]` 按原题顺序保存；展示序号由消费方根据数组顺序生成，加载器和源文件均不包含 `position`。

`reviewStatus` 和 `reviewNote` 继续随原题公开，保留已有的条目状态及影响理解的题意缺口、适用范围等说明。`confirmed` 条目在公开结构中不要求标准题映射；标准题对应关系和原题分段由网站维护，不改写 `originalTitle`。

题集相关固定值见 schema 的 `collectionKind`、`collectionAccess`、`collectionVerification` 和 `collectionReviewStatus`；读者侧中文显示和分组也在相应定义的扩展元数据中维护。

## 结构变更

新增字段、修改固定值或中文显示时，只在 `content.schema.json` 定义规则；若变更涉及公开记录之间的引用，再调整 `scripts/lib/content.mjs` 的语义校验。随后更新本说明中的语义解释、相关回归测试和受影响的索引逻辑。Web 不复制 schema 规则。批量导入、分类重构、字段迁移或编号策略变化应先在 [Issue](https://github.com/didilili/mianstack/issues) 中讨论目标、范围与兼容影响，具体维护方式见[维护说明](../MAINTAINING.md)。
