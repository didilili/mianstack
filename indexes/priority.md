# 优先准备

> 本文件由 `npm run build:indexes` 生成，请勿手工修改。

[返回题库总索引](../INDEX.md) · [在线阅读](https://mianstack.com/must-review)

这里收录当前标记为“优先准备”的 52 道核心题，适合第一次打开仓库或面试临近时先过一遍。

## 页内导航

- [模型基础与推理](#category-1)
- [RAG 与知识系统](#category-2)
- [Agent 原理与系统](#category-3)
- [AI 应用工程与治理](#category-4)
- [软件工程基础](#category-5)
- [项目与综合面试](#category-6)

<a id="category-1"></a>
## 模型基础与推理

- [Q-3683 大语言模型与传统 NLP 模型有什么区别？](../questions/Q-3683.md) · [在线阅读](https://mianstack.com/question/q-3683)
- [Q-3685 Tokenizer 的原理是什么，如何影响大模型训练与推理？](../questions/Q-3685.md) · [在线阅读](https://mianstack.com/question/q-3685) · **已有答案**
- [Q-4241 Transformer 从接收用户输入到生成输出会经历哪些主要步骤？](../questions/Q-4241.md) · [在线阅读](https://mianstack.com/question/q-4241)

<a id="category-2"></a>
## RAG 与知识系统

- [Q-0047 RAG 从知识入库到在线问答的完整流程是什么？](../questions/Q-0047.md) · [在线阅读](https://mianstack.com/question/q-0047) · **已有答案**
- [Q-3692 RAG 检索优化有哪些常见策略，如何组合？](../questions/Q-3692.md) · [在线阅读](https://mianstack.com/question/q-3692) · **已有答案**
- [Q-3721 Query 重构有哪些常见方法，各适合什么场景？](../questions/Q-3721.md) · [在线阅读](https://mianstack.com/question/q-3721)
- [Q-3722 文档解析在 RAG 中有什么作用，解析错误会带来哪些影响？](../questions/Q-3722.md) · [在线阅读](https://mianstack.com/question/q-3722) · **已有答案**
- [Q-3970 RAG、传统检索加生成与模型微调有什么区别，分别适合哪些场景？](../questions/Q-3970.md) · [在线阅读](https://mianstack.com/question/q-3970)
- [Q-3998 RAG 召回率与准确率发生冲突时应如何权衡？](../questions/Q-3998.md) · [在线阅读](https://mianstack.com/question/q-3998)
- [Q-4014 RAG 的切块、索引、存储、检索和排序中，哪些环节最影响最终效果？](../questions/Q-4014.md) · [在线阅读](https://mianstack.com/question/q-4014)

<a id="category-3"></a>
## Agent 原理与系统

- [Q-0050 如何保证模型提供正确参数并可靠地调用工具？](../questions/Q-0050.md) · [在线阅读](https://mianstack.com/question/q-0050) · **已有答案**
- [Q-0051 多轮对话变长时，如何控制上下文长度并选择压缩策略？](../questions/Q-0051.md) · [在线阅读](https://mianstack.com/question/q-0051) · **已有答案**
- [Q-0052 上下文压缩或摘要会丢失信息，如何让损失尽可能小？](../questions/Q-0052.md) · [在线阅读](https://mianstack.com/question/q-0052) · **已有答案**
- [Q-0117 何时沿用开源 Agent 框架，何时选择自行封装或从零开发？](../questions/Q-0117.md) · [在线阅读](https://mianstack.com/question/q-0117) · **已有答案**
- [Q-0140 Workflow 和 Agent 有什么区别？](../questions/Q-0140.md) · [在线阅读](https://mianstack.com/question/q-0140) · **已有答案**
- [Q-0145 同一用户与多个 AI 角色的记忆如何维护和隔离？](../questions/Q-0145.md) · [在线阅读](https://mianstack.com/question/q-0145)
- [Q-3921 Agent 相比普通大模型聊天增加了哪些执行步骤和能力？](../questions/Q-3921.md) · [在线阅读](https://mianstack.com/question/q-3921)
- [Q-3930 选择开源框架构建 Agent Runtime 时应考虑哪些维度？](../questions/Q-3930.md) · [在线阅读](https://mianstack.com/question/q-3930)
- [Q-3939 AI 项目使用了哪些模型能力，分别实现什么功能？](../questions/Q-3939.md) · [在线阅读](https://mianstack.com/question/q-3939) · **已有答案**
- [Q-3946 如何判断一个系统只是调用 LLM 功能，还是构成了 Agent？](../questions/Q-3946.md) · [在线阅读](https://mianstack.com/question/q-3946)
- [Q-3972 AI Agent 有哪些常用设计模式，分别适合解决什么问题？](../questions/Q-3972.md) · [在线阅读](https://mianstack.com/question/q-3972) · **已有答案**
- [Q-4030 如何从零设计面向云产品的智能客服系统？](../questions/Q-4030.md) · [在线阅读](https://mianstack.com/question/q-4030)
- [Q-4036 为什么自研 Agent Runtime，而不直接使用开源框架？](../questions/Q-4036.md) · [在线阅读](https://mianstack.com/question/q-4036)
- [Q-4061 智能问数 Agent 的架构和执行流程应如何设计？](../questions/Q-4061.md) · [在线阅读](https://mianstack.com/question/q-4061) · **已有答案**
- [Q-4075 运维知识库系统应设计成 QA 助手还是 Agent？](../questions/Q-4075.md) · [在线阅读](https://mianstack.com/question/q-4075)
- [Q-4188 Agent 解决什么问题，为什么选择 Agent 而不是直接调用大模型？](../questions/Q-4188.md) · [在线阅读](https://mianstack.com/question/q-4188)

<a id="category-4"></a>
## AI 应用工程与治理

- [Q-0053 Agent 解决了什么业务问题，如何证明实际提效？](../questions/Q-0053.md) · [在线阅读](https://mianstack.com/question/q-0053) · **已有答案**
- [Q-0056 如何量化评估 Agent 输出质量或任务成功率？](../questions/Q-0056.md) · [在线阅读](https://mianstack.com/question/q-0056) · **已有答案**
- [Q-0059 Agent 效果不达预期时，如何分析 Bad Case 并确定优化方向？](../questions/Q-0059.md) · [在线阅读](https://mianstack.com/question/q-0059) · **已有答案**
- [Q-0143 如何发现、定位并处理大模型 API 调用失败？](../questions/Q-0143.md) · [在线阅读](https://mianstack.com/question/q-0143) · **已有答案**
- [Q-3694 Agent 如何验证工具确实执行成功，避免产生任务完成幻觉？](../questions/Q-3694.md) · [在线阅读](https://mianstack.com/question/q-3694) · **已有答案**
- [Q-3707 什么是大模型幻觉？](../questions/Q-3707.md) · [在线阅读](https://mianstack.com/question/q-3707) · **已有答案**
- [Q-3708 大模型为什么会产生幻觉？](../questions/Q-3708.md) · [在线阅读](https://mianstack.com/question/q-3708) · **已有答案**
- [Q-3976 如何证明 RAG 系统端到端回答效果变好，而不只是召回指标提升？](../questions/Q-3976.md) · [在线阅读](https://mianstack.com/question/q-3976)
- [Q-3977 模型服务如何权衡响应速度、回答准确性与调用成本？](../questions/Q-3977.md) · [在线阅读](https://mianstack.com/question/q-3977)
- [Q-4011 如何理解 AI 技术栈，它通常可以划分为哪些模块？](../questions/Q-4011.md) · [在线阅读](https://mianstack.com/question/q-4011)
- [Q-4017 Agent 服务故障时如何通过熔断、降级和重试实现高可用？](../questions/Q-4017.md) · [在线阅读](https://mianstack.com/question/q-4017) · **已有答案**
- [Q-4024 Agent 长任务失败时，如何定位是模型、检索还是工具的问题？](../questions/Q-4024.md) · [在线阅读](https://mianstack.com/question/q-4024)

<a id="category-5"></a>
## 软件工程基础

- [Q-3928 MySQL 索引为什么能提升查询效率，有无索引的时间复杂度如何比较？](../questions/Q-3928.md) · [在线阅读](https://mianstack.com/question/q-3928) · **已有答案**
- [Q-3934 Redis 是什么，核心特点与适用场景有哪些？](../questions/Q-3934.md) · [在线阅读](https://mianstack.com/question/q-3934)
- [Q-3935 Java 中 sleep 和 wait 有什么区别？](../questions/Q-3935.md) · [在线阅读](https://mianstack.com/question/q-3935)
- [Q-3953 如何避免 script 阻塞 HTML 解析，async 和 defer 有什么区别？](../questions/Q-3953.md) · [在线阅读](https://mianstack.com/question/q-3953)
- [Q-3956 HTTP/2 和 HTTP/3 的主要特性与区别是什么？](../questions/Q-3956.md) · [在线阅读](https://mianstack.com/question/q-3956)
- [Q-3959 TCP 拥塞控制如何工作，发生丢包或拥塞时窗口怎样变化？](../questions/Q-3959.md) · [在线阅读](https://mianstack.com/question/q-3959) · **已有答案**
- [Q-3969 联合索引在 B+ 树中如何组织键值顺序，为什么支持最左匹配？](../questions/Q-3969.md) · [在线阅读](https://mianstack.com/question/q-3969) · **已有答案**
- [Q-3982 Spring 如何处理循环依赖，哪些循环依赖无法解决？](../questions/Q-3982.md) · [在线阅读](https://mianstack.com/question/q-3982) · **已有答案**
- [Q-3983 JWT 登录认证的完整流程是什么？](../questions/Q-3983.md) · [在线阅读](https://mianstack.com/question/q-3983) · **已有答案**

<a id="category-6"></a>
## 项目与综合面试

- [Q-0001 请做一个自我介绍，说明自己的实习与学习经历。](../questions/Q-0001.md) · [在线阅读](https://mianstack.com/question/q-0001) · **已有答案**
- [Q-0002 请介绍一个你做过的项目，包括背景、架构与个人职责。](../questions/Q-0002.md) · [在线阅读](https://mianstack.com/question/q-0002) · **已有答案**
- [Q-0003 项目或实习中最难的问题是什么，你是如何解决的？](../questions/Q-0003.md) · [在线阅读](https://mianstack.com/question/q-0003) · **已有答案**
- [Q-0021 你的项目使用哪些技术栈，各自负责什么？](../questions/Q-0021.md) · [在线阅读](https://mianstack.com/question/q-0021) · **已有答案**
- [Q-0064 你是否完成过端到端需求，如何说明完整交付过程？](../questions/Q-0064.md) · [在线阅读](https://mianstack.com/question/q-0064)
