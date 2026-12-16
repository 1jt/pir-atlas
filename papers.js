const D = [
  {
    "id": 104,
    "n": "CGKS",
    "title": "Private Information Retrieval",
    "y": 1995,
    "v": "FOCS",
    "g": "multi",
    "s": "把一个查询拆给多台服务器",
    "how": "用户要读某一位，就向互不串通的服务器分别发送随机问题。单看一份请求，任何一台服务器都无法判断目标位置。用户合并回答，就能算出那一位。",
    "cost": "N 比特数据库的经典双服务器方案通信量为 O(N¹ᐟ³)。如果只用一台服务器并要求信息论隐私，标准模型下至少要传 N 比特。",
    "url": "https://www.wisdom.weizmann.ac.il/~oded/p_pir.html",
    "links": [],
    "tags": [
      "多服务器"
    ],
    "main": false,
    "alias": "Chor Goldreich Kushilevitz Sudan"
  },
  {
    "id": 111,
    "n": "KO97",
    "title": "Replication Is Not Needed: Single Database, Computationally-Private Information Retrieval",
    "y": 1997,
    "v": "FOCS",
    "g": "scan",
    "s": "单服务器也能省下下载全库的流量",
    "how": "只保留一份数据库，靠二次剩余假设保护查询。服务器即使看到完整的请求，也难以在可行的时间内判断用户选了哪一项。",
    "cost": "对任意固定 ε > 0，通信可做到 O(N^ε)。省掉了副本，但服务器仍需处理全库。",
    "url": "https://doi.org/10.1109/SFCS.1997.646125",
    "links": [
      [
        104,
        "对照",
        "只要求算力有限的服务器无法区分查询，单服务器通信量就能低于全库大小。"
      ]
    ],
    "tags": [
      "单服务器"
    ],
    "main": false
  },
  {
    "id": 112,
    "n": "BIM",
    "title": "Reducing the Servers’ Computation in Private Information Retrieval: PIR with Preprocessing",
    "y": 2000,
    "v": "CRYPTO",
    "g": "theory",
    "s": "多存多少辅助数据，查询时才能少读？",
    "how": "服务器把反复用到的结果提前算好，和原始数据库一起保存。论文研究这些额外存储能省去多少次读取。",
    "cost": "在标准模型下，各服务器的总工作量至少与库大小成正比。预存额外编码后，查询工作量可以降到次线性。",
    "url": "https://www.cs.bgu.ac.il/~beimel/Papers/BIM.pdf",
    "links": [
      [
        104,
        "借鉴",
        "除了通信量，BIM 还计算服务器为回答一次查询要读多少数据。"
      ]
    ],
    "tags": [
      "服务器预处理",
      "双高效 PIR"
    ],
    "main": false
  },
  {
    "id": 113,
    "n": "Dvir–Gopi",
    "title": "2-Server PIR with Sub-polynomial Communication",
    "y": 2015,
    "v": "STOC",
    "g": "multi",
    "s": "双服务器通信量降到次多项式级",
    "how": "用匹配向量编码位置，服务器回答多项式的值和导数。客户端借助这些额外信息，从两份回答里恢复目标。",
    "cost": "两台服务器只要不串通，就能提供信息论隐私。通信量 N^o(1) 描述的是库增大时的增长速度，实际延迟还取决于计算成本。",
    "url": "https://arxiv.org/abs/1407.6692",
    "links": [
      [
        104,
        "改进",
        "将双服务器 PIR 的通信量级从固定幂次降至次多项式。"
      ]
    ],
    "tags": [
      "多服务器"
    ],
    "main": false
  },
  {
    "id": 105,
    "n": "FSS / DPF",
    "title": "Function Secret Sharing: Improvements and Extensions",
    "y": 2016,
    "v": "CCS",
    "g": "multi",
    "s": "用两把短密钥指定一条记录",
    "how": "把一条只有目标位置为 1 的选择向量拆成两份，用短密钥表示。每台服务器只展开自己的那份。客户端合并两个回答，就能读出指定记录。",
    "cost": "与作者此前基于伪随机生成器的两方 DPF 相比，密钥长度约为原来的 1/4。用于双服务器 PIR 时，两台服务器需互不串通。",
    "url": "https://doi.org/10.1145/2976749.2978429",
    "links": [
      [
        104,
        "借鉴",
        "用计算安全的函数份额压缩多服务器查询。"
      ]
    ],
    "tags": [
      "多服务器"
    ],
    "main": false
  },
  {
    "id": 103,
    "n": "XPIR",
    "title": "XPIR: Private Information Retrieval for Everyone",
    "y": 2016,
    "v": "PETS",
    "g": "scan",
    "s": "用格加密加速全库扫描",
    "how": "把数据库排成多维数组，用支持加法的格加密逐维筛选。开源实现可根据网络速度和机器性能选择参数。",
    "cost": "可以用更多递归层数换取更短的请求，但会增加中间密文和响应成本。服务器计算仍随库大小线性增长。",
    "url": "https://doi.org/10.1515/popets-2016-0010",
    "links": [
      [
        111,
        "借鉴",
        "沿用单服务器计算隐私，改用适合批量运算的格加密。"
      ]
    ],
    "tags": [
      "单服务器"
    ],
    "main": false
  },
  {
    "id": 114,
    "n": "BIPW",
    "title": "Can We Access a Database Both Locally and Privately?",
    "y": 2017,
    "v": "TCC",
    "g": "theory",
    "s": "数据库公开编码后，能否只读少数位置？",
    "how": "设想人人都能访问编码过的数据库。怎样只读其中几个位置，又不让观察者猜出目标？作者给出结合秘密置换和纠错码的候选方案。",
    "cost": "目标是让通信量和查询工作量都低于线性。安全性依赖专门的置换困难假设，在标准假设下能否成立仍是另一问题。",
    "url": "https://eprint.iacr.org/2017/567",
    "links": [
      [
        112,
        "借鉴",
        "追问能否让一次数据库编码支持低成本私密访问。"
      ]
    ],
    "tags": [
      "服务器预处理",
      "双高效 PIR"
    ],
    "main": false,
    "alias": "Boyle Ishai Pass Wootters"
  },
  {
    "id": 115,
    "n": "CHR",
    "title": "Towards Doubly Efficient Private Information Retrieval",
    "y": 2017,
    "v": "TCC",
    "g": "theory",
    "s": "密钥公开后还能否快速查询？",
    "how": "数据库预先编码，持有密钥的读者只访问其中少数位置。作者分别分析只有指定客户端知道密钥、所有人都能获得密钥的情形。",
    "cost": "有界查询可用单向函数，服务端空间随库和允许查询次数线性增长。不限次版本使用额外困难假设。",
    "url": "https://eprint.iacr.org/2017/568",
    "links": [
      [
        114,
        "对照",
        "同期独立研究，比较谁持有数据库编码的密钥。"
      ]
    ],
    "tags": [
      "服务器预处理",
      "双高效 PIR"
    ],
    "main": false
  },
  {
    "id": 110,
    "n": "PIR-PSI",
    "title": "PIR-PSI: Scaling Private Contact Discovery",
    "y": 2018,
    "v": "PETS",
    "g": "app",
    "s": "找出已注册好友，保密整份通讯录",
    "how": "把 PIR 和私有集合求交结合起来。用户只知道哪些联系人已注册，服务方只能估计这份通讯录有多大。",
    "cost": "客户端 1,024 位联系人、服务端约 6,700 万条记录的多线程实验中，用时 1.36 秒，通信 4.28 MiB。",
    "url": "https://petsymposium.org/popets/2018/popets-2018-0037.php",
    "links": [
      [
        105,
        "对照",
        "从多方私密读取转向只让客户端获得集合交集。"
      ]
    ],
    "tags": [],
    "main": true,
    "adj": true
  },
  {
    "id": 106,
    "n": "PSIR",
    "title": "Private Stateful Information Retrieval",
    "y": 2018,
    "v": "CCS",
    "g": "prep",
    "s": "在客户端保留状态，缩小下次查询范围",
    "how": "每个客户端各自保留状态。下一次查询时，只有一小批记录需要执行昂贵的单服务器 PIR，其余工作用哈希或明文运算完成。",
    "cost": "对比当时的 PIR 实现，服务器 CPU 开销和在线通信量分别最低可降至原来的 1/10。具体节省幅度取决于所用配置，需要跨次保存状态。",
    "url": "https://eprint.iacr.org/2018/1083",
    "links": [
      [
        100,
        "对照",
        "PSIR 缩小每次要加密处理的数据集，SealPIR 缩小每次要发送的请求。"
      ]
    ],
    "tags": [
      "单服务器",
      "客户端预处理"
    ],
    "main": true
  },
  {
    "id": 100,
    "n": "SealPIR",
    "title": "PIR with Compressed Queries and Amortized Query Processing",
    "y": 2018,
    "v": "S&P",
    "g": "scan",
    "s": "短请求发给服务器，选择向量就地展开",
    "how": "客户端把下标编码进密文。服务器展开密文，得到一条加密的选择向量。批量查询还可以借助概率批处理码，共用一次扫描的结果。",
    "cost": "与 XPIR 相比，请求大小最小约为原来的 1/274，客户端构造请求的成本可降至约 1/16.4。服务器要负责展开，回复仍可能很大。",
    "url": "https://doi.org/10.1109/SP.2018.00062",
    "links": [
      [
        103,
        "改进",
        "保留递归取数，在服务端展开压缩的查询。"
      ]
    ],
    "tags": [
      "单服务器",
      "免下载数据库提示",
      "批量查询"
    ],
    "main": true,
    "alias": "Angel Chen Laine Setty"
  },
  {
    "id": 116,
    "n": "编码库容错",
    "title": "Robust Private Information Retrieval from Coded Systems with Byzantine and Colluding Servers",
    "y": 2018,
    "v": "ISIT",
    "g": "multi",
    "s": "既防服务器串通，也容忍错误和掉线",
    "how": "服务器分别存储广义 Reed–Solomon 编码的片段。设计查询时预留冗余，让错误答案和缺失答案仍能被纠正。",
    "cost": "在论文给出的节点数条件中，每容忍一台服务器答错需多计两台，每容忍一台掉线需多计一台。允许 b 台答错、r 台掉线，对应 2b+r 台冗余。隐私另受串通上限约束。",
    "url": "https://arxiv.org/abs/1802.03731",
    "links": [
      [
        104,
        "对照",
        "将完整副本换成纠删码，额外考虑失效节点。"
      ]
    ],
    "tags": [
      "多服务器",
      "验证与纠错"
    ],
    "main": true
  },
  {
    "id": 107,
    "n": "GH19",
    "title": "Compressible FHE with Applications to PIR",
    "y": 2019,
    "v": "TCC",
    "g": "scan",
    "s": "把多份同态计算结果压进更少的密文",
    "how": "同态计算会产生大量密文。服务器把结果重新打包，减少回复中的冗余，让用户下载的每一比特携带更多有用信息。",
    "cost": "给出码率 4/9 的 PIR 构造。底层加法同态加密的码率可以接近 1，这两个数字衡量的对象不同。",
    "url": "https://eprint.iacr.org/2019/733",
    "links": [
      [
        100,
        "对照",
        "GH19 侧重压缩回复，SealPIR 侧重压缩请求。"
      ]
    ],
    "tags": [
      "单服务器"
    ],
    "main": true
  },
  {
    "id": 109,
    "n": "Hafiz–Henry",
    "title": "A Bit More Than a Bit Is More Than a Bit Better: Faster (essentially) optimal-rate many-server PIR",
    "y": 2019,
    "v": "PETS",
    "g": "multi",
    "s": "稍增下载量，换取更短请求或更少计算",
    "how": "扩展此前只需比记录多下载一比特的协议。允许稍多一点冗余，就能更灵活地安排副本数量、请求长度和计算。",
    "cost": "下载率仍接近 1，前提是任意两台服务器都不串通。能节省多少计算和上传量，取决于记录长度和服务器数量。",
    "url": "https://petsymposium.org/popets/2019/popets-2019-0061.php",
    "links": [
      [
        104,
        "借鉴",
        "在多个不串通副本上专门优化有用数据占下载量的比例。"
      ]
    ],
    "tags": [
      "多服务器"
    ],
    "main": true
  },
  {
    "id": 108,
    "n": "Kurosawa",
    "title": "How to Correct Errors in Multi-Server PIR",
    "y": 2019,
    "v": "ASIACRYPT",
    "g": "multi",
    "s": "加快错误回复的纠正过程",
    "how": "即使有服务器故意答错，用户也要读出正确的一位。作者为已有多服务器协议设计高效解码算法，避免逐一搜索可能的错误组合。",
    "cost": "若共有 ℓ 台服务器，解码时间降到 O(ℓ³)。这是纠错环节的成本，未包含服务器扫描数据库所需时间。",
    "url": "https://eprint.iacr.org/2019/531",
    "links": [
      [
        116,
        "对照",
        "都允许错误回复，这里研究完整副本模型的解码时间。"
      ]
    ],
    "tags": [
      "多服务器",
      "验证与纠错"
    ],
    "main": true
  },
  {
    "id": 119,
    "n": "Leaky PIR",
    "title": "On the Capacity of Leaky Private Information Retrieval",
    "y": 2019,
    "v": "ISIT",
    "g": "multi",
    "s": "放宽查询隐私能省多少下载量？",
    "how": "用 ε 限制服务器区分不同查询的能力。作者研究每放宽一点隐私约束，用户最多能节省多少下载量。",
    "cost": "给出下载成本的界和可实现协议。ε 越大允许的泄露越多，相应结果不宜与完全隐私设置直接比较。",
    "url": "https://uweb.engr.arizona.edu/~tandonr/conference-papers/ISIT-2019-PIR.pdf",
    "links": [
      [
        104,
        "对照",
        "将不可区分条件放宽为可调节的泄露界。"
      ]
    ],
    "tags": [
      "多服务器"
    ],
    "main": true
  },
  {
    "id": 118,
    "n": "多轮拜占庭 PIR",
    "title": "The Capacity of Multi-round Private Information Retrieval from Byzantine Databases",
    "y": 2019,
    "v": "ISIT",
    "g": "multi",
    "s": "增加查询轮次，定位答错的服务器",
    "how": "先尝试正常解码。若各份回答相互矛盾，再追问少量问题，找出哪些服务器给了错误回答，随后只用可靠副本。",
    "cost": "当坏副本少于好副本时，多轮容量达到相应鲁棒 PIR 的容量。节省的是渐近下载量，代价是额外交互轮次。",
    "url": "https://arxiv.org/abs/1901.06907",
    "links": [
      [
        108,
        "对照",
        "从解码时间转向允许多轮时的最优下载量。"
      ]
    ],
    "tags": [
      "多服务器",
      "验证与纠错"
    ],
    "main": true
  },
  {
    "id": 117,
    "n": "置换谜题",
    "title": "Permuted Puzzles and Cryptographic Hardness",
    "y": 2019,
    "v": "TCC",
    "g": "theory",
    "s": "秘密置换能否让两组数据难以区分？",
    "how": "如果把样本的坐标按一个未知顺序打乱，原本容易区分的分布会变难吗？论文形式化此问题，并找出有标准假设支持的实例。",
    "cost": "作者找到了若干可用标准假设证明安全的实例。早期双高效 PIR 使用的具体假设仍要逐一分析。",
    "url": "https://eprint.iacr.org/2019/1256",
    "links": [
      [
        114,
        "借鉴",
        "提炼 BIPW 的置换假设并分析其适用条件。"
      ],
      [
        115,
        "借鉴",
        "CHR 和 BIPW 都依赖秘密置换。论文把两种构造背后的区分问题放在一起分析。"
      ]
    ],
    "tags": [
      "双高效 PIR"
    ],
    "main": true,
    "adj": true
  },
  {
    "id": 1,
    "n": "CK20",
    "title": "Private Information Retrieval with Sublinear Online Time",
    "y": 2020,
    "v": "EUROCRYPT",
    "g": "prep",
    "s": "预存异或值，在线查询只读部分记录",
    "how": "先把一组随机记录异或，保存结果作为提示。假设目标在这组记录里，再求一次去掉目标后的异或值，两次结果相异或就只剩目标。服务器只保存原库。",
    "cost": "双服务器版每次在线工作量约 √n。把准备成本分摊到 q 次查询后，每次约 n/q + √n，省略对数因子。另有依赖计算安全的单服务器版。",
    "url": "https://eprint.iacr.org/2019/1075",
    "links": [
      [
        104,
        "对照",
        "用查询前的准备换在线时间，突破传统无预处理 PIR 的全库扫描限制。"
      ],
      [
        112,
        "对照",
        "BIM 把辅助数据存到服务器，CK20 改由客户端私下保存短提示。"
      ],
      [
        106,
        "对照",
        "两者都允许客户端保留状态，CK20 进一步考察在线读取量能否低于线性。"
      ]
    ],
    "tags": [
      "单服务器",
      "多服务器",
      "客户端预处理"
    ],
    "main": true,
    "alias": "CGK Corrigan Gibbs Kogan"
  },
  {
    "id": 211,
    "n": "HHW · 已失效",
    "title": "Computational Code-Based Single-Server Private Information Retrieval",
    "y": 2020,
    "v": "ISIT",
    "g": "theory",
    "s": "随机线性码方案后来被证明会泄露下标",
    "how": "服务器用查询矩阵和文件作线性运算，客户端通过纠删解码恢复文件。Bordage 和 Lavauzelle 随后指出原方案不能保护目标下标。",
    "cost": "服务端主要做有限域乘加，下载率受码参数影响。后续研究（ePrint 2020/376）证明隐私可在多项式时间内被破坏，仅作历史案例。",
    "url": "https://arxiv.org/abs/2001.07049",
    "links": [
      [
        111,
        "对照",
        "探索单服务器计算隐私的另一种假设，原始候选方案后被否定。"
      ]
    ],
    "tags": [
      "单服务器"
    ],
    "main": true,
    "more": "https://eprint.iacr.org/2020/376"
  },
  {
    "id": 2,
    "n": "HPIR",
    "title": "Heterogeneous Private Information Retrieval",
    "y": 2020,
    "v": "NDSS",
    "g": "multi",
    "s": "按两台服务器的算力分配负载",
    "how": "改变秘密分享的方式，让性能强的服务器多算、多传，性能弱的服务器少承担。客户端可调节两边的负载比例。",
    "cost": "在 0.2 GB 库中取 456 KB 文件，按 4∶1 分配负载时，两台服务器分别计算 1.1 秒和 0.3 秒。低算力服务器的负担减轻，总流量可能增加。",
    "url": "https://www.ndss-symposium.org/ndss-paper/heterogeneous-private-information-retrieval/",
    "links": [
      [
        104,
        "借鉴",
        "沿用多服务器分担查询的思路，允许各台服务器分工不均。"
      ]
    ],
    "tags": [
      "多服务器"
    ],
    "main": true
  },
  {
    "id": 212,
    "n": "LV-PIR",
    "title": "Latent-variable Private Information Retrieval",
    "y": 2020,
    "v": "ISIT",
    "g": "app",
    "s": "只保护敏感属性，下载量还能降多少？",
    "how": "内容和敏感属性往往有关联。用户允许服务器得知一部分选取内容的线索，但要求这些线索不能帮助它推断敏感属性。查询方式取决于两者的联合分布。",
    "cost": "在单服务器信息论模型中，传统完全隐私要下载全部 K 条消息。只保护属性时，下载量可随关联结构降低，未必能隐藏具体下标。",
    "url": "https://doi.org/10.1109/ISIT44484.2020.9174451",
    "links": [
      [
        119,
        "对照",
        "从限制下标泄露程度转向完全隐藏指定的敏感属性。"
      ]
    ],
    "tags": [],
    "main": true
  },
  {
    "id": 210,
    "n": "Talek",
    "title": "Talek: Private Group Messaging with Hidden Access Patterns",
    "y": 2020,
    "v": "ACSAC",
    "g": "app",
    "s": "让服务器看不出谁在读哪个群组",
    "how": "用布谷鸟哈希把群消息分块存放，再用多服务器信息论 PIR 隐藏用户读取的块。这样，即使能观察通信流量，也较难从读取位置推断群组关系。",
    "cost": "至少需要一台服务器诚实。在论文的 3.2 万活跃用户实验中，平均端到端消息延迟约为 1.7 秒，服务器仍承担扫描工作。",
    "url": "https://eprint.iacr.org/2020/066",
    "links": [
      [
        104,
        "借鉴",
        "将多服务器信息论查询与消息存储分桶结合。"
      ]
    ],
    "tags": [],
    "main": true,
    "adj": true
  },
  {
    "id": 3,
    "n": "结构化数据库捷径",
    "title": "On Computational Shortcuts for Information-Theoretic PIR",
    "y": 2020,
    "v": "TCC",
    "g": "theory",
    "s": "能用决策树表示的数据，查询能更快吗？",
    "how": "把数据库看成函数的真值表。若函数能用区间或决策树简洁表示，某些基于 Reed–Muller 码的多服务器协议可直接利用这种结构。",
    "cost": "部分场景下，计算量接近查询长度与函数描述长度之和，省略对数因子。论文也给出了条件性下界，说明这种节省为何难以推广到一般析取范式和匹配向量方案。",
    "url": "https://doi.org/10.1007/978-3-030-64375-1_18",
    "links": [
      [
        104,
        "对照",
        "研究有简短表示的数据，而传统模型允许任意数据库。"
      ]
    ],
    "tags": [],
    "main": true
  },
  {
    "id": 10,
    "n": "Checklist",
    "title": "Private Blocklist Lookups with Checklist",
    "y": 2021,
    "v": "USENIX Security",
    "g": "app",
    "s": "查网址黑名单时连哈希前缀也保密",
    "how": "把双服务器预处理 PIR 接入浏览器。客户端存少量随机集合的摘要，查网址时仅访问部分数据，名单增加时分桶维护。",
    "cost": "在 Firefox 安全浏览实验中，相对先前的双服务器 PIR，服务端总成本降至约 1/6.7。相比原先泄露部分哈希的方式，通信约增至 3.3 倍。",
    "url": "https://www.usenix.org/conference/usenixsecurity21/presentation/kogan",
    "links": [
      [
        1,
        "改进",
        "把预处理查询用于真实黑名单，改进集合构造并处理新增记录。"
      ]
    ],
    "tags": [
      "多服务器",
      "客户端预处理",
      "动态更新"
    ],
    "main": true
  },
  {
    "id": 209,
    "n": "Coeus",
    "title": "Coeus: A System for Oblivious Document Ranking and Retrieval",
    "y": 2021,
    "v": "SOSP",
    "g": "app",
    "s": "隐藏搜索词、文档排名和阅读选择",
    "how": "先在密文上按词频和逆文档频率打分，再分别私下读取候选文档的元信息和最终正文，减少对大文件的重复提取。",
    "cost": "500 万篇英文维基文档、64K 词表、143 台云主机的实验中，排序并取回一篇约 3.9 秒，比文中的基线快约 24 倍。",
    "url": "https://eprint.iacr.org/2022/154",
    "links": [
      [
        100,
        "借鉴",
        "使用 SealPIR 进行文档检索，并拆分元数据与正文提取。"
      ]
    ],
    "tags": [],
    "main": true,
    "adj": true
  },
  {
    "id": 102,
    "n": "FastPIR / Addra",
    "title": "Addra: Metadata-private Voice Communication over Fully Untrusted Infrastructure",
    "y": 2021,
    "v": "OSDI",
    "g": "scan",
    "s": "无需展开整个查询就能读取语音信箱",
    "how": "Addra 用私密信箱隐藏谁和谁通话。它的 FastPIR 在压缩的 BFV 密文槽上并行计算，再通过旋转合并回复，减少内存和处理时间。",
    "cost": "80 台机器服务 3.2 万名用户，99% 的消息延迟不超过 726 毫秒。这是整个语音系统的端到端延迟，包含 PIR 以外的环节。",
    "url": "https://www.usenix.org/conference/osdi21/presentation/ahmad",
    "links": [
      [
        100,
        "对照",
        "SealPIR 压缩上传后在服务端展开，FastPIR 尽量直接在压缩表示上运算。"
      ]
    ],
    "tags": [
      "单服务器"
    ],
    "main": true
  },
  {
    "id": 201,
    "n": "Hybrid PIR",
    "title": "Revisiting Hybrid Private Information Retrieval",
    "y": 2021,
    "v": "CCS Poster",
    "g": "multi",
    "s": "用单服务器 PIR 压缩多服务器回复",
    "how": "多服务器先分担查询，再用 SealPIR 递归缩小流量。论文组合了 CIP-PIR 的早期版本和单服务器同态查询，可跨客户端共享预处理。",
    "cost": "这是一篇会议海报。作者报告在 8 GiB 库上比早期混合实现快约 4.36 倍，在 1 GiB 库上比 SealPIR 快约 11.16 倍。",
    "url": "https://doi.org/10.1145/3460120.3485346",
    "links": [
      [
        100,
        "借鉴",
        "用 SealPIR 做递归层，降低多服务器部分的通信量。"
      ]
    ],
    "tags": [
      "多服务器"
    ],
    "main": false,
    "status": "会议海报"
  },
  {
    "id": 213,
    "n": "LV-PIR 容量",
    "title": "On the Capacity of Latent Variable Private Information Retrieval",
    "y": 2021,
    "v": "ISIT",
    "g": "app",
    "s": "给出只保护敏感属性时的最优下载量",
    "how": "把请求内容和敏感属性放在同一个概率模型中，先证明任何合法查询都避不开的下载下界，再设计恰好达到该下界的查询。",
    "cost": "最优下载量由联合分布决定，但最优方案需穷举子集查询，计算可能难以承受。论文还提供两个省计算但未必最优的版本。",
    "url": "https://doi.org/10.1109/ISIT45174.2021.9517754",
    "links": [
      [
        212,
        "改进",
        "LV-PIR 只在部分情形给出结果。后续工作证明了下载量下界，并构造出达到下界的方案。"
      ]
    ],
    "tags": [],
    "main": true
  },
  {
    "id": 9,
    "n": "MulPIR",
    "title": "Communication–Computation Trade-offs in PIR",
    "y": 2021,
    "v": "USENIX Security",
    "g": "scan",
    "s": "用同态乘法换取更少的密文传输",
    "how": "先压缩 SealPIR 查询并改写服务端展开算法，再提出 MulPIR，用密文间乘法完成递归选取。论文也给出稀疏键值库的哈希查询方法。",
    "cost": "优化版 SealPIR 上传最多省 75%、下载最多省 80%。MulPIR 在大记录场景可进一步省通信，代价是服务端计算增加。",
    "url": "https://www.usenix.org/conference/usenixsecurity21/presentation/ali",
    "links": [
      [
        100,
        "改进",
        "优化 SealPIR 的请求压缩与展开算法，再用同态乘法减少递归过程中产生的密文。"
      ]
    ],
    "tags": [
      "单服务器",
      "免下载数据库提示",
      "关键词检索"
    ],
    "main": true
  },
  {
    "id": 4,
    "n": "OnionPIR",
    "title": "OnionPIR: Response Efficient Single-Server PIR",
    "y": 2021,
    "v": "CCS",
    "g": "scan",
    "s": "限制递归查询的回复膨胀",
    "how": "交替使用两种格同态加密，避免每递归一层都放大回复。有状态版还用同态复制网络，省去预先下载全库的步骤。",
    "cost": "查一条 30 KB 的记录，回复约 128 KB，是明文的 4.2 倍。随库大小不同，有状态版所需计算约为无状态版的 1/22 到 1/1.8。",
    "url": "https://doi.org/10.1145/3460120.3485381",
    "links": [
      [
        100,
        "对照",
        "针对递归取数导致的回复膨胀，改用两种同态加密协作。"
      ],
      [
        106,
        "改进",
        "有状态版改造 Patel 等人的框架，省去整库预下载。"
      ]
    ],
    "tags": [
      "单服务器"
    ],
    "main": true
  },
  {
    "id": 5,
    "n": "PIR with Default",
    "title": "Private Join and Compute from PIR with Default",
    "y": 2021,
    "v": "ASIACRYPT",
    "g": "app",
    "s": "查不到就返回默认值，隐藏交集大小",
    "how": "两个机构想对重合记录做计算，又不想暴露重合数量。论文把缺失项也变成合法输出，借此让两边在隐藏匹配情况时计算内积。",
    "cost": "2²⁵ 条记录上做 256 次查询，论文示例通信 44 MB。一个版本需摊销线性离线通信，另一个版本省通信但计算更重。",
    "url": "https://doi.org/10.1007/978-3-030-92075-3_21",
    "links": [
      [
        110,
        "对照",
        "从私下求交集转向对交集做计算，同时隐藏交集大小。"
      ]
    ],
    "tags": [],
    "main": true,
    "adj": true
  },
  {
    "id": 206,
    "n": "PIRSONA",
    "title": "You May Also Like... Privacy: Recommendation Systems Meet PIR",
    "y": 2021,
    "v": "PETS",
    "g": "app",
    "s": "不公开阅读历史也能获得个性化推荐",
    "how": "先用多服务器 PIR 私下取内容，再由四方联合处理隐藏的用户与物品矩阵，计算协同过滤推荐。效果依赖服务器之间较强的不串通条件。",
    "cost": "MovieLens 100K 数据集、画像维度 4 时，为 943 位用户各生成一项推荐约需 11±4 秒。该时间不含前面的训练。",
    "url": "https://petsymposium.org/popets/2021/popets-2021-0059.php",
    "links": [
      [
        109,
        "借鉴",
        "用 Hafiz 和 Henry 的高下载率协议实现隐私内容访问。"
      ]
    ],
    "tags": [],
    "main": true,
    "adj": true
  },
  {
    "id": 6,
    "n": "PPS · Shi 等",
    "title": "Puncturable Pseudorandom Sets and Private Information Retrieval with Near-Optimal Online Bandwidth and Time",
    "y": 2021,
    "v": "CRYPTO",
    "g": "prep",
    "s": "用短密钥描述删掉一项的随机集合",
    "how": "让服务器凭一把短密钥生成查询集合，却看不出被删掉的位置。两个不串通的服务器只需保存原库，可支持持续查询。",
    "cost": "基于 LWE，一轮在线交互只需多对数级通信。在线计算量和客户端存储均约 √n，省略对数因子。",
    "url": "https://doi.org/10.1007/978-3-030-84259-8_22",
    "links": [
      [
        1,
        "改进",
        "在支持大量连续查询的双服务器版本中，把在线通信从约 √n 压到多对数级。"
      ]
    ],
    "tags": [
      "多服务器",
      "客户端预处理"
    ],
    "main": true
  },
  {
    "id": 8,
    "n": "Random-Index PIR",
    "title": "Random-Index PIR and Applications",
    "y": 2021,
    "v": "TCC",
    "g": "app",
    "s": "由协议私下抽取记录，用户无需指定下标",
    "how": "客户端不指定下标，协议随机选出记录并告诉客户端下标和内容。适用于在公钥目录中秘密抽样，论文用它改进区块链上的秘密保存。",
    "cost": "双服务器版本无需预处理，也无需客户端发送查询，就可做到信息论隐私。代价是无法直接指定目标。不限交互轮数时可与普通 PIR 相互转换。",
    "url": "https://iacr.org/archive/tcc2021/130420124/130420124.pdf",
    "links": [
      [
        104,
        "对照",
        "将输入的目标下标改为随机产生的输出，适合私密抽样。"
      ]
    ],
    "tags": [],
    "main": true,
    "adj": true
  },
  {
    "id": 7,
    "n": "摊销 Rate-1 OT",
    "title": "Amortizing Rate-1 OT and Applications to PIR and PSI",
    "y": 2021,
    "v": "TCC",
    "g": "theory",
    "s": "多次不经意传输共用一次准备",
    "how": "让多次不经意传输共享昂贵的准备步骤。用这项技术做 PIR，长记录下回复中真正有用的数据占比可以接近 100%。",
    "cost": "基于双线性配对假设，初次客户端发送 O(λ log n) 个群元素，后续每次 O(log n) 个。λ 是安全参数，群元素数不能直接当成字节数。",
    "url": "https://iacr.org/archive/tcc2021/130420212/130420212.pdf",
    "links": [
      [
        107,
        "对照",
        "两项工作都追求高下载率，分别采用压缩密文和摊销不经意传输。"
      ]
    ],
    "tags": [],
    "main": true,
    "adj": true
  },
  {
    "id": 16,
    "n": "Batched DP-PIR",
    "title": "Batched Differentially Private Information Retrieval",
    "y": 2022,
    "v": "USENIX Security",
    "g": "batch",
    "s": "混合多人的请求，用差分隐私换取吞吐",
    "how": "多台服务器把不同用户的请求打乱，并插入假查询。最后一台只能看到加噪后的查询频数。协议提供差分隐私，要求至少一台服务器诚实。",
    "cost": "在论文的批量及预处理条件下，相对库大小的摊销通信和计算为常数。测试批量达数亿次，不能把这项结果当成单次完全隐私查询的开销。",
    "url": "https://www.usenix.org/conference/usenixsecurity22/presentation/albab",
    "links": [
      [
        100,
        "对照",
        "这里同时汇集很多个客户端并放宽隐私保证，和同一个客户端一次查多条的批量 PIR 有别。"
      ],
      [
        119,
        "对照",
        "都允许有限信息泄露，这里保护的是混洗后整批查询的统计量。"
      ]
    ],
    "tags": [
      "批量查询"
    ],
    "main": true
  },
  {
    "id": 12,
    "n": "CHK22",
    "title": "Single-Server Private Information Retrieval with Sublinear Amortized Time",
    "y": 2022,
    "v": "EUROCRYPT",
    "g": "prep",
    "s": "单服务器的一次准备可供多次查询",
    "how": "客户端只需从同一台服务器下载一份短提示。每次都能根据上一次的结果决定接下来查什么，达到使用上限后才更新提示。",
    "cost": "全同态版本查询至少约 √n 次后，摊销计算、通信和客户端存储均约 √n（略去对数及安全参数因子）。生成提示本身仍需线性工作。",
    "url": "https://doi.org/10.1007/978-3-031-07085-3_1",
    "links": [
      [
        1,
        "改进",
        "原来的单服务器方案在线快，但预处理难以摊销。这里让一次提示支持多次自适应查询。"
      ]
    ],
    "tags": [
      "单服务器",
      "客户端预处理"
    ],
    "main": true
  },
  {
    "id": 18,
    "n": "CIP-PIR",
    "title": "GPU-accelerated PIR with Client-Independent Preprocessing for Large-Scale Applications",
    "y": 2022,
    "v": "USENIX Security",
    "g": "multi",
    "s": "服务器预先算一部分异或，余下交给 GPU",
    "how": "把一部分异或运算提前到服务器本地，准备阶段不需要客户端参与。所有客户端共享这份准备工作，再用 GPU 并行处理剩余运算。",
    "cost": "双服务器测试中，GPU 版比作者的 CPU 版最多快 2.1 倍，查 25 GB 库用时不到 1 秒。仍依赖服务器串通数低于门限。",
    "url": "https://www.usenix.org/conference/usenixsecurity22/presentation/gunther",
    "links": [
      [
        1,
        "对照",
        "准备工作由服务器本地完成，避免给每个客户端分别做预处理。"
      ]
    ],
    "tags": [
      "多服务器",
      "服务器预处理",
      "GPU 与硬件"
    ],
    "main": true
  },
  {
    "id": 17,
    "n": "Constant-weight PIR",
    "title": "Constant-weight PIR: Single-round Keyword PIR via Constant-weight Equality Operators",
    "y": 2022,
    "v": "USENIX Security",
    "g": "batch",
    "s": "关键词编码中 1 的数量决定乘法深度",
    "how": "每个关键词都编码成一串 0 和 1，并且所有码字中 1 的个数相同。服务器只检查指定位置上的密文，就能判断关键词是否相等。",
    "cost": "乘法深度由 1 的个数决定，不随原关键词位数直接增长。相等判断这一步最高加速 10 倍，整个查询还包括读出记录等步骤。",
    "url": "https://www.usenix.org/conference/usenixsecurity22/presentation/mahdavi",
    "links": [
      [
        9,
        "对照",
        "MulPIR 先哈希到几个候选位置，恒重码方案直接在密文上检查关键词是否相等。"
      ]
    ],
    "tags": [
      "单服务器",
      "免下载数据库提示",
      "关键词检索"
    ],
    "main": true,
    "alias": "等重码 恒重码 CWPIR"
  },
  {
    "id": 11,
    "n": "GCWise",
    "title": "Garbled Circuits with Sublinear Evaluator",
    "y": 2022,
    "v": "EUROCRYPT",
    "g": "app",
    "s": "在混淆电路中按秘密下标查表",
    "how": "针对有很多条件分支的混淆电路，让执行方只处理部分材料。由此得到 Garbled PIR，可在电路中按秘密下标读公共表，再接着计算。",
    "cost": "有 b 个分支时，发送的材料量和执行方工作量都约为 √b，生成方仍需约 b 的工作量（略去对数因子）。这是电路模型下的成本。",
    "url": "https://web.cs.ucla.edu/~rafail/PUBLIC/264.html",
    "links": [
      [
        1,
        "对照",
        "同样追求在线少做计算，这里取出的数据可直接交给后续安全电路。"
      ]
    ],
    "tags": [],
    "main": true,
    "adj": true
  },
  {
    "id": 19,
    "n": "Incremental PIR",
    "title": "Incremental Offline/Online PIR",
    "y": 2022,
    "v": "USENIX Security",
    "g": "prep",
    "s": "库有变化时，只更新受影响的提示",
    "how": "为原来的随机集合增加增量维护方法。追加、删除或原位修改记录时保留已有预处理结果，客户端额外保存少量辅助信息。",
    "cost": "更新代价随改动数量而变。论文的 iCK 实验中，在百万条记录上做一万次混合改动，更新提示的计算成本约为从头预处理的 1/56。",
    "url": "https://www.usenix.org/conference/usenixsecurity22/presentation/ma",
    "links": [
      [
        1,
        "改进",
        "把 CK 的双服务器随机集合和提示改造成可增量维护的形式。"
      ],
      [
        10,
        "对照",
        "Checklist 将新增记录分桶，这里直接更新已有的预处理结果。"
      ]
    ],
    "tags": [
      "客户端预处理",
      "动态更新"
    ],
    "main": true
  },
  {
    "id": 85,
    "n": "OMR",
    "title": "Oblivious Message Retrieval",
    "y": 2022,
    "v": "CRYPTO",
    "g": "app",
    "s": "不知道下标也能私密收信",
    "how": "收件人并不知道哪些消息属于自己。服务器用全同态加密检测目标消息，并把稀疏的匹配结果压成一个加密摘要。",
    "cost": "原文估算服务器每扫描 100 万条消息约花费 1 美元，收件人解码时间在约 20 毫秒以内。",
    "url": "https://eprint.iacr.org/2021/1256",
    "links": [
      [
        104,
        "对照",
        "从已知位置读取扩展到由密文条件决定结果集的任务。"
      ]
    ],
    "tags": [],
    "main": true,
    "adj": true
  },
  {
    "id": 21,
    "n": "Pantheon",
    "title": "Pantheon: Private Retrieval from Public Key-Value Store",
    "y": 2022,
    "v": "PVLDB",
    "g": "batch",
    "s": "多核并行，按键查值只需一轮交互",
    "how": "在密文上批量比较键，再用并行化的 FastPIR 提取匹配值。客户端一轮便能查询公开键值库，服务器可把工作拆到多核或多台机器。",
    "cost": "用 48 个虚拟 CPU 查询 64K 条记录的数据库，服务器耗时约 1.15 秒，比论文采用的恒重码关键词 PIR 基线快约 93 倍。年份按 PVLDB 16(4) 卷期。",
    "url": "https://doi.org/10.14778/3574245.3574251",
    "links": [
      [
        102,
        "借鉴",
        "把 FastPIR 并行化，用于取回匹配键对应的值。"
      ],
      [
        17,
        "对照",
        "在统一配置下比较单轮关键词检索的服务端延迟。"
      ]
    ],
    "tags": [
      "单服务器",
      "关键词检索"
    ],
    "main": true
  },
  {
    "id": 203,
    "n": "PY22 · 服务端下界",
    "title": "Limits of Preprocessing for Single-Server PIR",
    "y": 2022,
    "v": "SODA",
    "g": "theory",
    "s": "服务端多存多少才能少读原库？",
    "how": "服务器可以保留 r 比特辅助信息。令 t 为查询一次要读取原库的次数，即使不计处理和读取辅助信息的成本，r 和 t 也无法同时任意缩小。",
    "cost": "在论文的安全和误差条件下，r 至少为对数级时，t·r = Ω(n log n)。若 r 仅为 O(log n)，仍须读 Ω(n) 项。",
    "url": "https://doi.org/10.1137/1.9781611977073.99",
    "links": [
      [
        112,
        "改进",
        "在相应探测模型下，把此前 Ω(n) 的乘积下界提高一个对数因子。"
      ]
    ],
    "tags": [
      "单服务器",
      "服务器预处理"
    ],
    "main": true
  },
  {
    "id": 13,
    "n": "Spiral",
    "title": "Spiral: Fast, High-Rate Single-Server PIR via FHE Composition",
    "y": 2022,
    "v": "S&P",
    "g": "scan",
    "s": "按运算类型切换密文，同时缩小请求和回复",
    "how": "按操作选择 Regev 或 GSW 密文，加入高效的密文转换和打包。提供面向普通查询、连续读取及大记录的不同版本。",
    "cost": "相比 OnionPIR，基础版在论文多组配置中查询大小至多为原来的 1/4.5、吞吐至少翻倍。百万级记录下，流式打包版达 1.9 GB/s，下载率 0.81。",
    "url": "https://eprint.iacr.org/2022/368",
    "links": [
      [
        4,
        "改进",
        "沿用组合两种同态加密的思路，优化密文转换和打包，同时缩小请求与回复。"
      ]
    ],
    "tags": [
      "单服务器",
      "免下载数据库提示"
    ],
    "main": true
  },
  {
    "id": 15,
    "n": "vPIR · 数据库属性",
    "title": "Verifiable Private Information Retrieval",
    "y": 2022,
    "v": "TCC",
    "g": "verify",
    "s": "让服务器证明数据库满足指定条件",
    "how": "服务器给记录时还要证明所用数据库满足条件，例如某类记录恰有多少条。用批量论证将许多局部检查压缩成一个证明。",
    "cost": "对能以有限状态单遍检查的属性，一轮即可返回答案和证明，总通信次线性。公开验证版本依赖 LWE 或 DLIN 等假设。",
    "url": "https://eprint.iacr.org/2022/1560",
    "links": [
      [
        104,
        "对照",
        "在隐藏查询之外，增加对服务器所用数据库属性的证明。"
      ]
    ],
    "tags": [
      "验证与纠错"
    ],
    "main": true,
    "alias": "verifiable private information retrieval"
  },
  {
    "id": 126,
    "n": "ZWW 容错检索",
    "title": "Byzantine-Robust Private Information Retrieval with Low Communication and Efficient Decoding",
    "y": 2022,
    "v": "AsiaCCS",
    "g": "multi",
    "s": "有服务器答错时，如何少传数据又能解码？",
    "how": "一部分服务器可能故意返回错误值。研究如何在允许这种错误的同时，减少通信并让客户端能有效恢复正确记录。",
    "cost": "目前只核实了会议题录和后续论文的引用。具体通信量和解码复杂度待核实。",
    "url": "https://doi.org/10.1145/3488932.3497773",
    "links": [
      [
        108,
        "对照",
        "同属允许错误回答的多服务器 PIR，需同时核对可容忍的错误数和解码开销。"
      ]
    ],
    "tags": [
      "多服务器",
      "验证与纠错"
    ],
    "main": true,
    "version": "另见 ASIACRYPT 2025 列表译码容错 PIR 的相关工作及参考文献 42。"
  },
  {
    "id": 205,
    "n": "信息论 DPF",
    "title": "Information-Theoretic Distributed Point Functions",
    "y": 2022,
    "v": "ITC",
    "g": "multi",
    "s": "不依赖计算困难假设的分布式点函数",
    "how": "将只有目标位置非零的选择向量拆成多把短密钥。各台服务器只能看到自己的部分，合并计算结果即可用于私密检索。",
    "cost": "三台服务器能提供统计隐私，四台可提供完美隐私。密钥长度为 n^o(1)，服务器仍可能需要扫描全库。",
    "url": "https://doi.org/10.4230/LIPIcs.ITC.2022.17",
    "links": [
      [
        105,
        "对照",
        "将基于计算困难性的分布式点函数换成信息论版本，需要更多服务器。"
      ]
    ],
    "tags": [
      "多服务器"
    ],
    "main": true
  },
  {
    "id": 204,
    "n": "全检错与有限纠错",
    "title": "Multi-Server PIR with Full Error Detection and Limited Error Correction",
    "y": 2022,
    "v": "ITC",
    "g": "multi",
    "s": "只剩一台诚实服务器，还能发现错误吗？",
    "how": "假定每份恶意回复只能利用有限数量的查询。论文分别研究能纠正多少错误，以及错误多到无法纠正时，客户端能否至少发现回答有问题。",
    "cost": "若通信为次线性，不可能保证百分之百检错。允许极小漏检概率后，单台隐私版本的通信可达 n^o(1)，还可纠正接近一半的错误。",
    "url": "https://doi.org/10.4230/LIPIcs.ITC.2022.1",
    "links": [
      [
        108,
        "对照",
        "除了纠正有限数量的错误，进一步研究恶意回复过多时的检错能力。"
      ]
    ],
    "tags": [
      "多服务器",
      "验证与纠错"
    ],
    "main": true
  },
  {
    "id": 14,
    "n": "多服务器纠错界",
    "title": "On the Optimal Communication Complexity of Error-Correcting Multi-Server PIR",
    "y": 2022,
    "v": "TCC",
    "g": "multi",
    "s": "容忍 b 台服务器答错，要多传多少数据？",
    "how": "要从 ℓ 台服务器的回答中纠正 b 个错误，需要 ℓ > 2b。作者把所需通信量与较少服务器上的普通 PIR 对应起来，分别分析零差错和允许极小失败概率的情形。",
    "cost": "固定服务器数，随数据库增大，完美纠错的最优通信量与 ℓ−2b 台服务器上的普通 PIR 同阶。允许统计误差时只需达到 ℓ−b 台的通信量级。",
    "url": "https://eprint.iacr.org/2022/1206",
    "links": [
      [
        204,
        "对照",
        "前作研究能检出和纠正多少错误，本文计算保证纠错至少要传多少数据。"
      ],
      [
        108,
        "借鉴",
        "沿着多服务器纠错路线，进一步研究最优通信量。"
      ]
    ],
    "tags": [
      "多服务器",
      "验证与纠错"
    ],
    "main": true
  },
  {
    "id": 214,
    "n": "缓存辅助 MuPIR",
    "title": "Fundamental Limits of Cache-aided Multiuser PIR: The Two-message Two-user Case",
    "y": 2022,
    "v": "ISIT",
    "g": "multi",
    "s": "两人各取一条，缓存能省多少下载？",
    "how": "两个用户各从两条消息中选一条。每人用自己的缓存抵消广播中多余的部分，从同一批回复中读出所需内容。",
    "cost": "对任意 N 台服务器，论文给出缓存大小与最低下载量的关系。例如 N=2 时，每人缓存相当于一条消息的 2/3，总广播量只相当于 1 条消息。",
    "url": "https://doi.org/10.1109/ISIT50566.2022.9834425",
    "links": [
      [
        104,
        "对照",
        "从单人检索扩展到两个有缓存、目标不同的用户共同使用广播回复。"
      ]
    ],
    "tags": [],
    "main": true
  },
  {
    "id": 27,
    "n": "Authenticated PIR",
    "title": "Authenticated Private Information Retrieval",
    "y": 2023,
    "v": "USENIX Security",
    "g": "verify",
    "s": "检查返回记录是否与指定数据库一致",
    "how": "客户端可以拒绝伪造的记录。多服务器版要求至少一台服务器诚实。单服务器版则需要客户端事先从可信渠道获得一份短摘要。",
    "cost": "在含 350 万把 PGP 公钥的 3 GiB 数据库上，双服务器查询耗时不到 1.2 核秒。单服务器版的开销约为当时无认证方案的 30–100 倍。",
    "url": "https://www.usenix.org/conference/usenixsecurity23/presentation/colombo",
    "links": [
      [
        15,
        "对照",
        "vPIR 检查整个数据库是否满足指定条件，Authenticated PIR 检查取回的那条记录是否与库一致。"
      ],
      [
        14,
        "对照",
        "检测到不一致后可安全中止，无需在坏回复中恢复正确答案。"
      ]
    ],
    "tags": [
      "单服务器",
      "多服务器",
      "验证与纠错"
    ],
    "main": true
  },
  {
    "id": 217,
    "n": "Berman 码 t-PIR",
    "title": "t-PIR Schemes with Flexible Parameters via Star Products of Berman Codes",
    "y": 2023,
    "v": "ISIT",
    "g": "multi",
    "s": "灵活选择存储冗余和抗串通门限",
    "how": "用两种二进制 Berman 码分别编码存储和查询。分析两种码逐位置相乘的结果，就能算出各组参数下的检索效率。",
    "cost": "论文给出不同配置的码率，可以根据服务器数量、存储率、下载率和串通上限 t 选参数。这几项指标未必能同时取到最优值。",
    "url": "https://arxiv.org/abs/2305.04606",
    "links": [
      [
        116,
        "对照",
        "改用二进制编码族，侧重存储与抗串通参数的可选范围。"
      ]
    ],
    "tags": [
      "多服务器"
    ],
    "main": true
  },
  {
    "id": 200,
    "n": "FrodoPIR",
    "title": "FrodoPIR: Simple, Scalable, Single-Server Private Information Retrieval",
    "y": 2023,
    "v": "PETS",
    "g": "scan",
    "s": "服务器只预处理一次，所有用户共享结果",
    "how": "服务器用 LWE 加密和矩阵乘法处理查询。提前算出的数据不依赖用户身份，只需统一分发，每个客户端各自保存一份。",
    "cost": "约百万条、每条 1 KB 时，服务器用时不到 1 秒，回复小于记录的 3.6 倍。上传仍随记录数线性增长，在 2²⁰ 条时约 4 MB。",
    "url": "https://petsymposium.org/popets/2023/popets-2023-0022.php",
    "links": [
      [
        4,
        "对照",
        "两者都有状态版本，FrodoPIR 侧重跨客户端共享准备工作和小回复。"
      ]
    ],
    "tags": [
      "单服务器",
      "客户端预处理"
    ],
    "main": true
  },
  {
    "id": 202,
    "n": "LMW · DEPIR",
    "title": "Doubly Efficient Private Information Retrieval and Fully Homomorphic RAM Computation from Ring LWE",
    "y": 2023,
    "v": "STOC",
    "g": "theory",
    "s": "一次编码，后续查询只需多对数级计算",
    "how": "把回答查询转化为求多元多项式的值。服务器提前整理好系数，收到请求后就能快速求值。在 Ring-LWE 假设下，用户无需持有数据库专用密钥或私有提示。",
    "cost": "对任意固定 ε > 0，预处理时间和空间为 O(n^(1+ε))，单次通信量和计算量均为多对数级，更新时间为 O(n^ε)。",
    "url": "https://eprint.iacr.org/2022/1703",
    "links": [
      [
        112,
        "借鉴",
        "回到由服务器统一编码的模型，目标是让所有客户端都能低成本查询。"
      ],
      [
        114,
        "对照",
        "从依赖专门假设的候选方案推进到服务器能自行预处理的 Ring-LWE 构造。"
      ],
      [
        12,
        "对照",
        "CHK22 由客户端各自保存提示，LMW 让服务器多存一份编码供所有用户查询。"
      ]
    ],
    "tags": [
      "单服务器",
      "服务器预处理",
      "双高效 PIR"
    ],
    "main": true,
    "alias": "Lin Mook Wichs"
  },
  {
    "id": 26,
    "n": "LP23 · 可调集合",
    "title": "Near-Optimal Private Information Retrieval with Preprocessing",
    "y": 2023,
    "v": "TCC",
    "g": "prep",
    "s": "改动短密钥就能增删集合元素",
    "how": "客户端用短密钥描述一个很大的伪随机集合。通过修改密钥，就能加入或删去常数个元素，不必把整个集合发给单台服务器。",
    "cost": "基于 LWE，服务端摊销计算量约 √n，摊销通信量为多对数级。论文分析了将预处理成本分摊到约 √n 次查询的情形。",
    "url": "https://eprint.iacr.org/2022/830",
    "links": [
      [
        12,
        "改进",
        "通过可增删的伪随机集合，降低单服务器预处理方案的摊销通信。"
      ],
      [
        24,
        "对照",
        "LP23 通过修改集合来隐藏查询，ZLTS23 通过指定伪随机函数的个别输出来实现。两者是同期独立工作。"
      ]
    ],
    "tags": [
      "客户端预处理"
    ],
    "main": true
  },
  {
    "id": 29,
    "n": "SimplePIR / DoublePIR",
    "title": "One Server for the Price of Two: Simple and Fast Single-Server Private Information Retrieval",
    "y": 2023,
    "v": "USENIX Security",
    "g": "scan",
    "s": "用整数乘加把扫描速度提高到接近内存带宽",
    "how": "把数据库看成一个矩阵，预先算好与下标无关的部分，作为提示交给客户端。每次查询仍要扫描全库，但每读一个字节只需很少的乘加运算。DoublePIR 多做一层递归，进一步缩小提示。",
    "cost": "以 1 GB 数据库为例。SimplePIR 单核吞吐 10 GB/s，客户端预存 121 MB，每次通信 242 KB。DoublePIR 将预存量降至 16 MB，代价是每次通信增至 345 KB，单核吞吐降至 7.4 GB/s。",
    "url": "https://www.usenix.org/conference/usenixsecurity23/presentation/henzinger",
    "links": [
      [
        200,
        "对照",
        "两篇同期独立工作都用 LWE 和可共享预处理，参数、数据布局与优化重点不同。"
      ],
      [
        13,
        "对照",
        "Spiral 注重降低密文通信，SimplePIR 用较大的提示换取高速线性扫描。"
      ],
      [
        111,
        "借鉴",
        "DoublePIR 重用经典递归思想，减少客户端要保存的提示。"
      ]
    ],
    "tags": [
      "单服务器",
      "客户端预处理"
    ],
    "main": true,
    "alias": "LWE Henzinger Hong Corrigan Gibbs Meiklejohn Vaikuntanathan"
  },
  {
    "id": 28,
    "n": "SparsePIR",
    "title": "Don’t be Dense: Efficient Keyword PIR for Sparse Databases",
    "y": 2023,
    "v": "USENIX Security",
    "g": "batch",
    "s": "稀疏键值表查询只需返回一份密文",
    "how": "先把稀疏键值表编码成便于做线性组合的形式。客户端根据关键词直接构造查询，免去保存完整映射表的开销，还能使用底层 PIR 的递归和批量分桶优化。",
    "cost": "与布谷鸟哈希关键词方案相比，回复从两份密文降到一份。基于 Spiral、2²⁰ 条 256 B 记录的实验中，回复从 42 KB 降至 21 KB。",
    "url": "https://www.usenix.org/conference/usenixsecurity23/presentation/patel",
    "links": [
      [
        9,
        "对照",
        "用稀疏编码替代布谷鸟哈希的多个候选桶，避免返回多份结果。"
      ],
      [
        13,
        "借鉴",
        "将 Spiral 作为底层索引查询，保持递归优化。"
      ],
      [
        17,
        "对照",
        "同样按关键词查找，通过提前编码省去逐项密文相等比较。"
      ]
    ],
    "tags": [
      "单服务器",
      "关键词检索"
    ],
    "main": true
  },
  {
    "id": 208,
    "n": "SPG / SqueezePIR",
    "title": "SPG: Structure-Private Graph Database via SqueezePIR",
    "y": 2023,
    "v": "PVLDB",
    "g": "app",
    "s": "用低秩压缩加快图节点特征的私密读取",
    "how": "利用图学习任务可容忍微小数值偏差的特点，低秩压缩节点特征，再用 PIR 隐藏读取了哪些节点，减少从访问模式推断图结构的机会。",
    "cost": "作者报告，SqueezePIR 相对 FastPIR 平均加速 11.85 倍，准确率损失小于 2%。关键前提是任务可以容忍近似结果。",
    "url": "https://www.vldb.org/pvldb/vol16/p1615-liang.pdf",
    "links": [
      [
        102,
        "对照",
        "FastPIR 要求精确取回记录。图学习能容忍少量误差，SqueezePIR 因此可以先压缩特征再读取。"
      ]
    ],
    "tags": [],
    "main": true,
    "adj": true
  },
  {
    "id": 207,
    "n": "Tiptoe",
    "title": "Private Web Search with Tiptoe",
    "y": 2023,
    "v": "SOSP",
    "g": "app",
    "s": "把私密网页搜索转成向量近邻查询",
    "how": "将网页和查询转成语义向量，在密文上计算相似度，再用改造后的 SimplePIR 取回网址。集群用于提速，不依赖服务器之间不串通。",
    "cost": "45 台机器搜索 3.6 亿个网页，端到端约 2.7 秒、共 145 核秒，通信 56.9 MiB，其中 42.2 MiB 可在用户输入前完成。",
    "url": "https://people.eecs.berkeley.edu/~henrycg/pubs/tiptoe/",
    "links": [
      [
        29,
        "借鉴",
        "复用 SimplePIR 的线性同态计算，用第二层加密减少客户端长期保存的材料。"
      ],
      [
        209,
        "对照",
        "Coeus 用词频给网页打分，Tiptoe 比较语义向量之间的距离。"
      ]
    ],
    "tags": [],
    "main": true,
    "adj": true
  },
  {
    "id": 22,
    "n": "TreePIR · DDH",
    "title": "TreePIR: Sublinear-Time and Polylog-Bandwidth Private Information Retrieval from DDH",
    "y": 2023,
    "v": "CRYPTO",
    "g": "prep",
    "s": "先缩小到约 √n 个候选位置，再查一次",
    "how": "用树状结构生成伪随机集合，把目标限定在约 √n 个候选位置中，再调用一次单服务器 PIR。整个双服务器构造可基于判定性 Diffie–Hellman 假设。",
    "cost": "双服务器下摊销计算为次线性，通信为多对数级。实现可以换用其他内层 PIR，此时安全假设随内层方案改变。",
    "url": "https://doi.org/10.1007/978-3-031-38545-2_10",
    "links": [
      [
        6,
        "改进",
        "用较弱的可穿孔伪随机函数与小规模单服务器查询组合，减少对重型格密码的依赖。"
      ]
    ],
    "tags": [
      "多服务器",
      "客户端预处理"
    ],
    "main": true
  },
  {
    "id": 25,
    "n": "Vectorized BatchPIR",
    "title": "Vectorized Batch Private Information Retrieval",
    "y": 2023,
    "v": "S&P",
    "g": "batch",
    "s": "把多个查询装进同一个密文",
    "how": "将目标记录分配到不同桶，利用同态密文的多个槽位并行查询，再把原先分开的请求和回复合并传输。",
    "cost": "论文在约百万条、每条 256 B 的数据库中一次取 256 条，总通信量为各对比方案的约 1/7.5 到 1/98.5。收益取决于批量和记录大小。",
    "url": "https://eprint.iacr.org/2022/1262",
    "links": [
      [
        100,
        "改进",
        "沿用 Angel 等人的批量分桶方法，进一步合并不同桶的计算和通信。"
      ]
    ],
    "tags": [
      "单服务器",
      "批量查询"
    ],
    "main": true
  },
  {
    "id": 23,
    "n": "Yeo · 批量下界",
    "title": "Lower Bounds for (Batch) PIR with Private Preprocessing",
    "y": 2023,
    "v": "EUROCRYPT",
    "g": "theory",
    "s": "一次查 k 项，提示至少要存多少？",
    "how": "假设数据库按原样保存、可以复制。客户端离线保留 r 比特提示，一次要取 k 项，论文研究所有服务器合计至少读多少项 t。",
    "cost": "对常数台服务器，若 r ≥ k，则 t·r = Ω(nk)。若 r < k，则 t = Ω(n)。结论允许小概率出错，不直接覆盖任意编码存储。",
    "url": "https://doi.org/10.1007/978-3-031-30545-0_18",
    "links": [
      [
        12,
        "改进",
        "将单项查询的空间与读取下界推广到批量，并补上单项情形的对数差距。"
      ],
      [
        203,
        "对照",
        "PY22 研究服务器多存 r 比特能省多少次读取。这里的 r 比特由客户端保存。"
      ]
    ],
    "tags": [
      "客户端预处理",
      "批量查询"
    ],
    "main": true
  },
  {
    "id": 24,
    "n": "ZLTS23",
    "title": "Optimal Single-Server Private Information Retrieval",
    "y": 2023,
    "v": "EUROCRYPT",
    "g": "theory",
    "s": "单服务器摊销通信量降到多对数级",
    "how": "用可秘密指定个别输出的伪随机函数，并结合全同态加密。这样服务器能用简短描述处理查询，却不知道客户端指定了哪些位置。",
    "cost": "基于 LWE，每次查询只需一轮交互，摊销通信量为多对数级。双方摊销计算量和客户端存储均约为 √n，忽略对数和安全参数因子。",
    "url": "https://eprint.iacr.org/2022/609",
    "links": [
      [
        12,
        "改进",
        "保留约 √n 的摊销计算量和客户端存储，把约 √n 的通信降到多对数级。"
      ],
      [
        6,
        "借鉴",
        "把双服务器构造中的随机集合思路用于单服务器，支持隐蔽地指定输出。"
      ]
    ],
    "tags": [
      "单服务器",
      "客户端预处理"
    ],
    "main": true
  },
  {
    "id": 215,
    "n": "双服务器结果验证",
    "title": "Two-Server Private Information Retrieval with Optimized Download Rate and Result Verification",
    "y": 2023,
    "v": "ISIT",
    "g": "verify",
    "s": "两台服务器中一台答错，客户端可检出",
    "how": "在线性秘密分享协议中加入一致性检查。可以由客户端私下验证，也可以公开验证。发现错误即可中止，无需先判断哪台服务器给了错误回答。",
    "cost": "计算安全的私下验证版本用同态哈希缩小证明，下载率可接近 1/2，与无验证版相近。该指标未计上传，查询隐私为信息论级。",
    "url": "https://arxiv.org/abs/2301.11730",
    "links": [
      [
        204,
        "对照",
        "聚焦两台服务器和下载成本，允许发现错误后中止。"
      ],
      [
        27,
        "对照",
        "同样允许一台服务器给出错误回复，这里重点比较不同验证密钥下的下载率。"
      ]
    ],
    "tags": [
      "多服务器",
      "验证与纠错"
    ],
    "main": true,
    "alias": "PIR-RV"
  },
  {
    "id": 216,
    "n": "含噪侧信息 PIR",
    "title": "Private Information Retrieval When Private Noisy Side Information is Available",
    "y": 2023,
    "v": "ISIT",
    "g": "multi",
    "s": "本地副本有噪声，还能省多少下载量？",
    "how": "客户端手中每个文件都有一份带噪版本。服务器知道可能的噪声分布，却不应知道哪个文件用了哪种分布，也不应知道目标文件。",
    "cost": "对 N 台完整副本、最多 T 台串通的情形，给出离散无记忆噪声模型下的最优下载率。结果受已有副本质量影响。",
    "url": "https://doi.org/10.1109/ISIT54713.2023.10206733",
    "links": [
      [
        214,
        "对照",
        "缓存未必能精确复原一部分记录，这里允许每份本地文件都带噪声。"
      ]
    ],
    "tags": [],
    "main": true
  },
  {
    "id": 30,
    "n": "ChalametPIR",
    "title": "Call Me By My Name: Simple, Practical Private Information Retrieval for Keyword Queries",
    "y": 2024,
    "v": "CCS",
    "g": "batch",
    "s": "按关键词查值，只发一次下标查询",
    "how": "用 Binary Fuse 过滤器把键值表编码成数组。客户端从键算出几个位置，将它们合成一次加密查询，不必逐一检索。",
    "cost": "以 FrodoPIR 为底层协议，查询约 100 万个值、每个值 256 B 的数据库，服务器在线耗时约 100 ms，回复约 4 kB。仍需执行 FrodoPIR 的预处理。",
    "url": "https://eprint.iacr.org/2024/092",
    "links": [
      [
        200,
        "借鉴",
        "把 FrodoPIR 的索引查询扩展成关键词查询。"
      ],
      [
        29,
        "借鉴",
        "除了 FrodoPIR，ChalametPIR 也可以用 SimplePIR 的线性查询取值。"
      ],
      [
        28,
        "对照",
        "用可恢复值的过滤器，减少稀疏键空间带来的开销。"
      ]
    ],
    "tags": [
      "单服务器",
      "关键词检索"
    ],
    "main": true
  },
  {
    "id": 32,
    "n": "DPIR",
    "title": "Distributed PIR: Scaling Private Messaging via the Users’ Machines",
    "y": 2024,
    "v": "CCS",
    "g": "app",
    "s": "收信者按收信量分担服务器计算",
    "how": "服务器把私密收信的计算分派给用户设备，验证外包结果，剔除提交错误结果的参与者。每人按收信量分担工作。",
    "cost": "约 250 台客户端设备各贡献一个核心时，论文报告相对 Pung、Addra 分别提升约 4.31 倍、3.25 倍。需要参与者持续提供算力。",
    "url": "https://eprint.iacr.org/2024/978",
    "links": [
      [
        102,
        "对照",
        "将集中在消息服务器上的负载分摊给用户。"
      ]
    ],
    "tags": [],
    "main": true
  },
  {
    "id": 40,
    "n": "GZS",
    "title": "Efficient Pre-processing PIR Without Public-Key Cryptography",
    "y": 2024,
    "v": "EUROCRYPT",
    "g": "prep",
    "s": "只用对称密码，在线通信降到四次方根级",
    "how": "客户端保存提示，用伪随机函数压缩查询描述。双服务器直接降低通信量，单服务器则把部分带宽需求移到后台维护。",
    "cost": "忽略对数因子，双服务器通信和单服务器在线通信均为 N 的四次方根级。单服务器摊销离线通信、计算和本地空间仍为平方根级。",
    "url": "https://eprint.iacr.org/2023/1574",
    "links": [
      [
        46,
        "对照",
        "Piano 的在线通信量约为 √N，GZS 用对称密码将其降至 N 的四次方根量级。"
      ]
    ],
    "tags": [
      "单服务器",
      "多服务器",
      "客户端预处理"
    ],
    "main": true
  },
  {
    "id": 38,
    "n": "HintlessPIR",
    "title": "Hintless Single-Server Private Information Retrieval",
    "y": 2024,
    "v": "CRYPTO",
    "g": "scan",
    "s": "省掉 SimplePIR 的提示下载，继续高速扫描",
    "how": "原本由客户端保存并使用的提示现在留在服务器。服务器在密文上完成相关矩阵乘法，客户端无需保存与数据库有关的状态。配套方案 TensorPIR 进一步缩小通信量。",
    "cost": "8 GB 数据库上 HintlessPIR 吞吐约 6.37 GB/s。TensorPIR 把通信量从平方根级降到立方根级，但实际参数下计算可能更贵。",
    "url": "https://doi.org/10.1007/978-3-031-68400-5_6",
    "links": [
      [
        29,
        "改进",
        "保留 SimplePIR 的快速扫描，省去向客户端传输提示。"
      ]
    ],
    "tags": [
      "单服务器",
      "服务器预处理",
      "免下载数据库提示"
    ],
    "main": true,
    "alias": "TensorPIR"
  },
  {
    "id": 84,
    "n": "HomeRun",
    "title": "HomeRun: High-efficiency Oblivious Message Retrieval, Unrestricted",
    "y": 2024,
    "v": "CCS",
    "g": "app",
    "s": "收信数量不再受预设上限约束",
    "how": "用两台半诚实且不串通的服务器支持多次收信，隐藏这些请求之间的关联，也允许清理已领消息与辅助数据。",
    "cost": "作者的单线程广域网实验中，服务器总运行时间约为 Liu 等人 OMR 的 1/3830。换用两台不串通服务器，安全模型有变化。",
    "url": "https://eprint.iacr.org/2024/188",
    "links": [
      [
        85,
        "对照",
        "两者都做私密收信。HomeRun 换用双服务器并支持清理历史数据。"
      ]
    ],
    "tags": [
      "多服务器"
    ],
    "main": true,
    "adj": true
  },
  {
    "id": 39,
    "n": "ISW 空间与带宽下界",
    "title": "PIR with Client-Side Preprocessing: Information-Theoretic Constructions and Lower Bounds",
    "y": 2024,
    "v": "CRYPTO",
    "g": "theory",
    "s": "本地空间太小，连续查询就要多传数据",
    "how": "给出不依赖计算困难假设的单服务器预处理方案，也证明客户端存得越少，连续查询就必须交换更多数据。",
    "cost": "对 N 比特库，若本地状态少于 t/2 比特，信息论安全下连续 t 次查询总通信至少 N/2 比特。只统计在线流量会遗漏维护代价。",
    "url": "https://doi.org/10.1007/978-3-031-68400-5_5",
    "links": [
      [
        46,
        "对照",
        "说明在黑盒使用单向函数等限制下，Piano 的空间与总带宽权衡接近极限。"
      ],
      [
        23,
        "对照",
        "从空间与探测次数转向空间与通信的限制。"
      ]
    ],
    "tags": [
      "客户端预处理"
    ],
    "main": true
  },
  {
    "id": 33,
    "n": "KsPIR",
    "title": "Faster FHE-Based Single-Server Private Information Retrieval",
    "y": 2024,
    "v": "CCS",
    "g": "scan",
    "s": "省去 Spiral 的密文展开步骤",
    "how": "改变多维数据库逐层合并的方式，省去 Spiral 中的密文展开。一个版本把耗时的运算提前完成，另一个版本把矩阵分块相乘。",
    "cost": "相对 Spiral，有预处理的版本在线吞吐约为其 10.7 倍。无预处理版测的是总体吞吐，约为 Spiral 的 5.8 倍。",
    "url": "https://doi.org/10.1145/3658644.3690233",
    "links": [
      [
        13,
        "改进",
        "重做 Spiral 的维度折叠，降低同态计算成本。"
      ]
    ],
    "tags": [
      "单服务器"
    ],
    "main": true
  },
  {
    "id": 35,
    "n": "MIR",
    "title": "Simple and Practical Amortized Sublinear Private Information Retrieval using Dummy Subsets",
    "y": 2024,
    "v": "CCS",
    "g": "prep",
    "s": "用伪装集合隐藏查询目标",
    "how": "每条提示只覆盖数据库中的部分分区。查询时从真实集合中删去目标，再用剩余分区生成伪装集合。既可用单服务器，也可用两台不串通的服务器。",
    "cost": "论文早期版本使用 8 GB 库、32 B 记录。单服务器每次摊销通信 47 KB、耗时 4.5 ms，双服务器分别为 34 KB、2.7 ms。单服务器需离线读取全库。",
    "url": "https://doi.org/10.1145/3658644.3690266",
    "links": [
      [
        1,
        "借鉴",
        "保留客户端提示，用伪装集合减少重复查询开销。"
      ],
      [
        46,
        "对照",
        "两者都只依赖伪随机函数。Piano 替换目标位置，MIR 另构造一组伪装记录。"
      ]
    ],
    "tags": [
      "单服务器",
      "多服务器",
      "客户端预处理"
    ],
    "main": true,
    "alias": "MSLPIR Dummy Subsets",
    "version": "早期稿的标题省去了 using Dummy Subsets。"
  },
  {
    "id": 45,
    "n": "More is Merrier",
    "title": "More is Merrier: Relax the Non-Collusion Assumption in Multi-Server PIR",
    "y": 2024,
    "v": "S&P",
    "g": "multi",
    "s": "用经济激励降低服务器串通风险",
    "how": "从较大的服务器池中选择参与者，配合签名承诺、公开公告板、奖励和罚金，让理性参与者更难从串通中获利。",
    "cost": "常规查询与回答各增加一条签名承诺。还需部署公告板并处理争议，保护效果依赖参与者数量、收益模型和追责期限。",
    "url": "https://doi.org/10.1109/SP54263.2024.00095",
    "links": [
      [
        104,
        "对照",
        "研究现实部署中如何维持多服务器之间的不串通条件。"
      ]
    ],
    "tags": [
      "多服务器"
    ],
    "main": true
  },
  {
    "id": 46,
    "n": "Piano",
    "title": "Piano: Extremely Simple, Single-Server PIR with Sublinear Server Computation",
    "y": 2024,
    "v": "S&P",
    "g": "prep",
    "s": "提前保存异或值，单服务器查询只读约 √N 项",
    "how": "客户端先逐块读完整个库，存下多组记录的异或值。会议版删去目标所在块的偏移，按顺序发送其余偏移。服务器为每种缺块情况算一个答案，客户端选出对应的一项，还原记录并刷新提示。修订稿中，客户端提前存好各块随机抽取的索引和值，查询时用同块的预存索引替换目标。",
    "cost": "在线通信 O(√N)，客户端空间和双方摊销计算量都约为平方根级。作者稿报告，100 GB 库、网络往返 60 ms 时，实测响应约 73 ms。提示需要周期性重建。",
    "url": "https://ieeexplore.ieee.org/document/10646686/",
    "more": "https://eprint.iacr.org/2023/452.pdf",
    "links": [
      [
        12,
        "对照",
        "CHK22 和 Piano 都想让单服务器少读数据。Piano 用显式集合和伪随机函数避开昂贵的同态运算。"
      ],
      [
        1,
        "借鉴",
        "沿用先存集合异或值、查询时抵消的预处理思路。"
      ]
    ],
    "tags": [
      "单服务器",
      "客户端预处理"
    ],
    "main": true,
    "alias": "PIANO 提示"
  },
  {
    "id": 48,
    "n": "PIRANA",
    "title": "PIRANA: Faster Multi-query PIR via Constant-weight Codes",
    "y": 2024,
    "v": "S&P",
    "g": "batch",
    "s": "用一份密文并行比较多个恒重码",
    "how": "把相等判断放进同态密文的多个并行槽中，多次查询共享计算。还可用于带标签的私有集合求交。",
    "cost": "在作者选取的参数下，单查相对原始恒重码 PIR 最高加速 188.6 倍，多查相对向量化批量 PIR 最高加速 14.4 倍。",
    "url": "https://eprint.iacr.org/2022/1401",
    "links": [
      [
        17,
        "改进",
        "把逐个恒重码判等换成并行判等。"
      ],
      [
        25,
        "对照",
        "PIRANA 和 Vectorized BatchPIR 都批量查多个目标，这里比较两种并行方式的计算成本。"
      ]
    ],
    "tags": [
      "单服务器",
      "批量查询"
    ],
    "main": true,
    "alias": "等重码"
  },
  {
    "id": 34,
    "n": "Respire",
    "title": "Respire: High-Rate PIR for Databases with Small Records",
    "y": 2024,
    "v": "CCS",
    "g": "scan",
    "s": "压缩小记录查询的请求和回复",
    "how": "在不同大小的多项式环之间切换，压缩查询并把回答紧凑打包。除单条查询外，还能把多条小记录一起取回。",
    "cost": "从逾百万条 256 B 记录中取一条，在线通信 6.1 KB，约为 Spiral 的 1/5.9。论文测得的吞吐为 200–400 MB/s。",
    "url": "https://eprint.iacr.org/2024/1165",
    "links": [
      [
        13,
        "改进",
        "沿用 Spiral 框架，针对小记录改写打包与压缩。"
      ]
    ],
    "tags": [
      "单服务器",
      "免下载数据库提示",
      "批量查询"
    ],
    "main": true
  },
  {
    "id": 52,
    "n": "SinglePass",
    "title": "Single Pass Client-Preprocessing Private Information Retrieval",
    "y": 2024,
    "v": "USENIX Security",
    "g": "prep",
    "s": "只扫一遍库就能生成提示",
    "how": "在两台服务器不串通的前提下，每个数据块先随机打乱，再按列异或。每条记录只参与一份初始提示，新增或修改时能直接定位需要更新的提示。",
    "cost": "相对 Checklist 等方案，预处理快 45–100 倍，查询最高快 20 倍。更新预处理状态只需常数时间，仍要完成首次全库扫描。",
    "url": "https://www.usenix.org/conference/usenixsecurity24/presentation/lazzaretti",
    "links": [
      [
        10,
        "改进",
        "用分块置换减少重复覆盖，缩短初始化和更新。"
      ]
    ],
    "tags": [
      "多服务器",
      "客户端预处理",
      "动态更新"
    ],
    "main": true
  },
  {
    "id": 36,
    "n": "ThorPIR",
    "title": "ThorPIR: Single Server PIR via Homomorphic Thorp Shuffles",
    "y": 2024,
    "v": "CCS",
    "g": "prep",
    "s": "在一台服务器上洗牌，客户端免下载全库",
    "how": "把双服务器中的置换改成在密文上执行的 Thorp 洗牌。洗牌电路更浅，可以并行生成客户端提示，无需下载全库。",
    "cost": "离线通信随库大小次线性增长。作者估算较以往低带宽同态方案快约万倍，但端到端优势依赖大规模并行硬件。",
    "url": "https://eprint.iacr.org/2024/482",
    "links": [
      [
        52,
        "改进",
        "从 SinglePass 的双服务器置换出发，改造成单服务器协议。"
      ],
      [
        46,
        "对照",
        "以服务器同态计算换取客户端免去离线全库下载。"
      ]
    ],
    "tags": [
      "单服务器",
      "客户端预处理"
    ],
    "main": true
  },
  {
    "id": 53,
    "n": "VeriSimplePIR",
    "title": "VeriSimplePIR: Verifiability in SimplePIR at No Online Cost for Honest Servers",
    "y": 2024,
    "v": "USENIX Security",
    "g": "verify",
    "s": "一次离线证明，逐次核验 SimplePIR 回答",
    "how": "服务器提前生成一份可反复使用的证明。客户端能检查历次回答是否来自同一个格式合法的数据库，即使初始摘要也由不可信的服务器提供。",
    "cost": "诚实服务器的在线计算量与 SimplePIR 基本相同，在线通信量为其 1.1–1.5 倍。若客户端检出错误，则需重新生成离线证明。",
    "url": "https://www.usenix.org/conference/usenixsecurity24/presentation/de-castro",
    "links": [
      [
        29,
        "改进",
        "给 SimplePIR 加入可复用的一致性验证。"
      ],
      [
        27,
        "对照",
        "取消诚实生成摘要的前提，代价是维护客户端状态。"
      ]
    ],
    "tags": [
      "单服务器",
      "客户端预处理",
      "验证与纠错"
    ],
    "main": true,
    "alias": "de Castro"
  },
  {
    "id": 308,
    "n": "VH · 已失效",
    "title": "Code-Based Single-Server Private Information Retrieval: Circumventing the Sub-Query Attack",
    "y": 2024,
    "v": "ISIT",
    "g": "theory",
    "s": "修补一种泄露后，查询下标仍不安全",
    "how": "修改早期基于随机线性码的单服务器协议，试图消除子查询矩阵之间的秩差导致的隐私泄露。",
    "cost": "多文件查询的理论速率与原方案接近。CRYPTO 2026 的算术 PIR 研究随后指出该方案仍不安全，不能据此选择部署。",
    "url": "https://arxiv.org/abs/2402.02871",
    "links": [
      [
        211,
        "改进",
        "针对早期 HHW 方案中已知的一种隐私泄露进行修正。"
      ]
    ],
    "tags": [
      "单服务器"
    ],
    "main": true
  },
  {
    "id": 54,
    "n": "YPIR",
    "title": "YPIR: High-Throughput Single-Server PIR with Silent Preprocessing",
    "y": 2024,
    "v": "USENIX Security",
    "g": "scan",
    "s": "服务器自行预处理，客户端免下载提示",
    "how": "保留 SimplePIR 和 DoublePIR 的矩阵运算，把原先要提前发给客户端的大块数据压入环上密文。服务器能独自完成预处理。",
    "cost": "在同一台机器上，从 32 GB 库中取 1 比特或 1 字节。YPIR 单核 12.1 GB/s，每次通信 2.5 MB。SimplePIR 单核 12.5 GB/s，每次通信 1.5 MB，但需预先下载 724 MB 提示。",
    "url": "https://www.usenix.org/conference/usenixsecurity24/presentation/menon",
    "links": [
      [
        29,
        "改进",
        "压缩 DoublePIR 回复，取消离线通信。"
      ],
      [
        38,
        "对照",
        "同样免去客户端提示，采用不同的密文打包与预处理技术。"
      ]
    ],
    "tags": [
      "单服务器",
      "服务器预处理",
      "免下载数据库提示"
    ],
    "main": true
  },
  {
    "id": 41,
    "n": "主动安全编译器",
    "title": "Efficient and Generic Methods to Achieve Active Security in Private Information Retrieval and More Advanced Database Search",
    "y": 2024,
    "v": "EUROCRYPT",
    "g": "verify",
    "s": "把半诚实协议改成能容忍服务器作恶的协议",
    "how": "把原本要求服务器按规定执行的协议改造为即使部分服务器故意答错，仍能保护隐私和正确性的协议。转换方法也适用于多项式和常深度电路。",
    "cost": "通信与计算的额外倍率只依赖服务器数量的多项式。相对以往方案，PIR 的计算复杂度对服务器数的依赖有指数级改善。",
    "url": "https://doi.org/10.1007/978-3-031-58740-5_4",
    "links": [
      [
        14,
        "对照",
        "既关注错误下的恢复，也研究如何从半诚实协议通用转换。"
      ]
    ],
    "tags": [
      "多服务器",
      "验证与纠错"
    ],
    "main": true
  },
  {
    "id": 303,
    "n": "信息论洗牌 PIR",
    "title": "Information-Theoretic Single-Server PIR in the Shuffle Model",
    "y": 2024,
    "v": "ITC",
    "g": "multi",
    "s": "匿名混洗大量请求，单用户成本低于线性",
    "how": "多名无状态客户端同时经匿名通道发出请求，一台服务器完成一次预处理后，能以信息论安全提供低于线性的每个客户端成本。",
    "cost": "同时有多项式数量的客户端时，每个客户端通信和计算可做到 O(N^γ)，γ 为任意正常数。隐私误差为逆多项式级。",
    "url": "https://doi.org/10.4230/LIPIcs.ITC.2024.6",
    "links": [
      [
        202,
        "对照",
        "改变为匿名并发环境，以用户群体替代标准单服务器中的计算安全假设。"
      ]
    ],
    "tags": [],
    "main": true
  },
  {
    "id": 43,
    "n": "公钥操作下界",
    "title": "Lower-Bounds on Public-Key Operations in PIR",
    "y": 2024,
    "v": "EUROCRYPT",
    "g": "theory",
    "s": "通信受限时，公钥运算至少要做几次？",
    "how": "在通用群模型中，作者给出服务器必须执行的群运算次数下界，并将结论用于不经意传输扩展。",
    "cost": "对 N 比特库，若交互轮数为 o(N)、服务端通信不超过 cN（常数 c＜1），则通用群操作不能降至 o(N)。",
    "url": "https://doi.org/10.1007/978-3-031-58751-1_3",
    "links": [
      [
        40,
        "对照",
        "该下界的模型不涵盖可先读全库并长期保存提示的情形。"
      ]
    ],
    "tags": [],
    "main": true
  },
  {
    "id": 302,
    "n": "双高效 PIR 原型",
    "title": "Towards Practical Doubly-Efficient Private Information Retrieval",
    "y": 2024,
    "v": "FC",
    "g": "theory",
    "s": "把 LMW 构造写成可运行的 Rust 原型",
    "how": "分解密文环，重新选择表示数据库的多项式，并利用同态加密并行槽同时检索多个位置。给出 Rust 原型和存储估算。",
    "cost": "约 2¹³ 条的小库可在普通硬件上以分钟计完成，批量可在一次请求中编码多至 2¹⁶ 个索引。更大的数据库仍受服务器空间限制。",
    "url": "https://eprint.iacr.org/2023/1510",
    "links": [
      [
        202,
        "改进",
        "把 LMW 理论构造做成原型，量化内存和批量查询代价。"
      ]
    ],
    "tags": [
      "服务器预处理",
      "双高效 PIR"
    ],
    "main": true
  },
  {
    "id": 37,
    "n": "完全恶意安全的 APIR",
    "title": "Fully Malicious Authenticated PIR",
    "y": 2024,
    "v": "CRYPTO",
    "g": "verify",
    "s": "初始承诺也不必信任服务器",
    "how": "将真实查询与外观相同的验证请求混在一起。即使初始承诺由恶意服务器生成，它也难以利用用户是否中止推断查询目标。",
    "cost": "沿用 DDH 假设，通信和客户端计算均为平方根级。通过 k 次验证后，服务器仍可破坏中止隐私的概率上界为 2⁻ᵏ。",
    "url": "https://doi.org/10.1007/978-3-031-68400-5_4",
    "links": [
      [
        27,
        "改进",
        "去掉 DDH 方案要求初始承诺诚实生成的前提。"
      ]
    ],
    "tags": [
      "验证与纠错"
    ],
    "main": true
  },
  {
    "id": 51,
    "n": "批量密文压缩",
    "title": "Batch PIR and Labeled PSI with Oblivious Ciphertext Compression",
    "y": 2024,
    "v": "USENIX Security",
    "g": "batch",
    "s": "不暴露哪些回复为空，仍能压缩下载量",
    "how": "把含有大量零值的密文组织成随机线性方程组。客户端知道空位，可还原非零值，服务器无需知道哪些位置有用。",
    "cost": "压缩长度仅比理论最小值多约 5%。用于单、双服务器批量 PIR，通信最多节约 30%。需要客户端掌握空位或相关结构。",
    "url": "https://www.usenix.org/conference/usenixsecurity24/presentation/bienstock",
    "links": [
      [
        100,
        "借鉴",
        "批量分桶会产生冗余回复，密文压缩能去掉其中一部分。"
      ],
      [
        25,
        "对照",
        "Vectorized BatchPIR 将多个查询放进同一份密文。这里利用回复中的空位进一步压缩下载量。"
      ]
    ],
    "tags": [
      "批量查询"
    ],
    "main": true
  },
  {
    "id": 50,
    "n": "无条件安全客户端预处理",
    "title": "Information-Theoretic Multi-Server Private Information Retrieval with Client Preprocessing",
    "y": 2024,
    "v": "TCC",
    "g": "multi",
    "s": "拆分随机集合，不再依赖伪随机函数",
    "how": "把挖掉目标后的随机集合拆给多台服务器，每台只见一部分。用异或运算代替伪随机函数，在单台服务器被观察时提供信息论隐私。",
    "cost": "2t 台服务器、t≥2，忽略对数因子，在线计算和通信为 √N 级，客户端存储约 N^(1/2+1/(2t))。需限制串通。",
    "url": "https://eprint.iacr.org/2024/780",
    "links": [
      [
        1,
        "改进",
        "将双服务器预处理框架改写为多服务器、无计算假设版本。"
      ],
      [
        6,
        "借鉴",
        "从可穿孔伪随机集合扩展到可分给多方的随机集合。"
      ]
    ],
    "tags": [
      "多服务器",
      "客户端预处理"
    ],
    "main": true
  },
  {
    "id": 31,
    "n": "洗牌模型下的 PIR",
    "title": "Computationally Secure Aggregation and Private Information Retrieval in the Shuffle Model",
    "y": 2024,
    "v": "CCS",
    "g": "multi",
    "s": "打乱多个用户的请求，共用一份数据库",
    "how": "客户端拆分请求，由中间方打乱后交给同一数据库。用计算困难假设减少所需的份数，也能做安全聚合。",
    "cost": "在论文的 MDSD 假设与洗牌模型下，在线吞吐约为 SimplePIR 的 5–7 倍。需可信的匿名混合条件，不能直接套用到普通单服务器。",
    "url": "https://eprint.iacr.org/2024/870",
    "links": [
      [
        29,
        "对照",
        "在多出匿名通道的模型下比较在线开销。"
      ],
      [
        303,
        "对照",
        "同样使用洗牌，改用计算安全假设追求具体效率。"
      ]
    ],
    "tags": [],
    "main": true
  },
  {
    "id": 49,
    "n": "私密聚合查询",
    "title": "Private Aggregate Queries to Untrusted Databases",
    "y": 2024,
    "v": "NDSS",
    "g": "app",
    "s": "一轮取回筛选后的统计结果",
    "how": "为聚合条件预建辅助索引，用多服务器信息论 PIR 隐藏敏感条件。用户只取求和、均值等结果，服务器不知道哪些行参与。",
    "cost": "百万条推文、约三千个账号中选一个的实验，单台服务器约 14 ms 生成结果。这是预建索引下的计算时间，未含端到端开销。",
    "url": "https://doi.org/10.14722/ndss.2024.241211",
    "links": [
      [
        104,
        "借鉴",
        "把多服务器查询的目标从单条记录扩展为统计结果。"
      ]
    ],
    "tags": [],
    "main": true,
    "adj": true
  },
  {
    "id": 44,
    "n": "纠删码容错 PIR",
    "title": "Communication-Efficient, Fault Tolerant PIR over Erasure Coded Storage",
    "y": 2024,
    "v": "S&P",
    "g": "multi",
    "s": "服务器宕机或答错也能检索",
    "how": "用分布式点函数压缩请求，再用纠删码分片保存数据。即使部分服务器失联或发送错误回答，客户端也能恢复结果。",
    "cost": "4 GB 库、可容忍两台恶意服务器的实验中，与既有容错协议相比，最佳结果分别为总通信量降至约 1/39.2、延迟降至约 1/9.1。",
    "url": "https://doi.org/10.1109/SP54263.2024.00168",
    "links": [
      [
        105,
        "借鉴",
        "扩展基于树的点函数，使参与者失联时仍可回答。"
      ],
      [
        14,
        "对照",
        "除通信量外，还衡量容错时实际存储、延迟和计算。"
      ],
      [
        116,
        "对照",
        "同样研究编码存储容错，此处用计算假设压缩查询并评测原型。"
      ]
    ],
    "tags": [
      "多服务器",
      "验证与纠错"
    ],
    "main": true
  },
  {
    "id": 67,
    "n": "Distributional PIR",
    "title": "Distributional Private Information Retrieval",
    "y": 2025,
    "v": "USENIX Security",
    "g": "batch",
    "s": "优先取回热门记录，允许少量漏取",
    "how": "按请求热度拆分数据库，在不放宽查询隐私的前提下，让高频记录有更高成功率。客户端后续是否查询不能由之前的成功与否决定。",
    "cost": "在两组真实分布上，计算成本约为基线的 1/77 到 1/5。推文实验中每批 24 条平均取回 19 条，要求每条都能取到的场景不适用。",
    "url": "https://www.usenix.org/conference/usenixsecurity25/presentation/lehmkuhl",
    "links": [
      [
        100,
        "对照",
        "对比传统批编码，利用访问频率差异换取计算节省。"
      ],
      [
        16,
        "对照",
        "此处放宽的是查询成功率，差分隐私型 PIR 调整的是隐私保证。"
      ]
    ],
    "tags": [
      "批量查询"
    ],
    "main": true
  },
  {
    "id": 300,
    "n": "GKS · 匹配向量与导数",
    "title": "Improved PIR Schemes using Matching Vectors and Derivatives",
    "y": 2025,
    "v": "STOC",
    "g": "multi",
    "s": "三服务器检索进一步压低通信上界",
    "how": "让服务器在同一个有限域内计算多项式的值和导数，再用稀疏解码多项式恢复目标。这样可以减少高阶插值所需的数据。",
    "cost": "三服务器下，通信量写成 2 的幂后，指数从 √(log N) 级降至 (log N)^(1/3) 级，略去对数修正。该结论衡量渐近通信。",
    "url": "https://arxiv.org/abs/2411.11611",
    "links": [
      [
        113,
        "改进",
        "将双服务器的导数技巧扩展到更多服务器，给出更低的三服务器通信上界。"
      ]
    ],
    "tags": [
      "多服务器"
    ],
    "main": true
  },
  {
    "id": 68,
    "n": "KPIR · 键到索引",
    "title": "Practical Keyword Private Information Retrieval from Key-to-Index Mappings",
    "y": 2025,
    "v": "USENIX Security",
    "g": "batch",
    "s": "先把关键词映射到下标，再私密取值",
    "how": "给出 KPIRkvs、KPIRhash 和 KPIRindex。用稀疏键值表、哈希或紧凑映射把关键词转换成位置，再调用普通索引 PIR。",
    "cost": "不同库大小和记录长度下，在线通信量约为 ChalametPIR 的 1/178 到 1/15，运行速度为其 1.1–2.4 倍。映射存储与初始化成本另计。",
    "url": "https://www.usenix.org/conference/usenixsecurity25/presentation/hao",
    "links": [
      [
        30,
        "对照",
        "同样转换成索引检索，比较不同映射的存储、通信和查询次数。"
      ],
      [
        28,
        "借鉴",
        "沿着稀疏键空间编码成可查询向量的思路继续压缩。"
      ]
    ],
    "tags": [
      "单服务器",
      "关键词检索"
    ],
    "main": true,
    "alias": "Key-to-Index Hao"
  },
  {
    "id": 127,
    "n": "OnionPIRv2",
    "title": "OnionPIRv2: Efficient Single-Server PIR",
    "y": 2025,
    "v": "ePrint",
    "g": "scan",
    "s": "优化 OnionPIR 的计算与打包",
    "how": "保留原方案中两种格同态加密协作的思路，加入改进的查询打包和数据库维度选择，减少实际运行开销。",
    "cost": "论文报告 3 KB 记录的回复约为原记录的 3.7 倍，测得的服务器计算吞吐最高约为 1,372 MB/s。",
    "url": "https://eprint.iacr.org/2025/1142",
    "links": [
      [
        4,
        "改进",
        "直接优化 OnionPIR 的实现，同时测量回复大小和服务端计算速度。"
      ]
    ],
    "tags": [
      "单服务器"
    ],
    "main": false,
    "status": "预印本 · 会议归属未核实"
  },
  {
    "id": 312,
    "n": "Pacmann",
    "title": "Pacmann: Efficient Private Approximate Nearest Neighbor Search",
    "y": 2025,
    "v": "ICLR",
    "g": "app",
    "s": "私密读取局部图，搜索相似向量",
    "how": "客户端本地决定近邻图的下一步，用批量 Piano 隐藏每次读取的子图，服务器看不到用户的查询向量。需要先预处理图索引。",
    "cost": "最高一亿向量的实验中，相比此前私密近邻检索，计算时间最多降低 62%，端到端延迟最多降低 22%。只能保证近似结果。",
    "url": "https://proceedings.iclr.cc/paper_files/paper/2025/hash/391d50b3fe1c59b3e2b8b644e0c8fe81-Abstract-Conference.html",
    "links": [
      [
        46,
        "借鉴",
        "把 Piano 扩展成批量查询，在图搜索中逐跳隐藏访问。"
      ]
    ],
    "tags": [],
    "main": true,
    "adj": true
  },
  {
    "id": 65,
    "n": "Peer2PIR",
    "title": "Peer2PIR: Private Queries for IPFS",
    "y": 2025,
    "v": "S&P",
    "g": "app",
    "s": "隐藏 IPFS 上的节点、提供者与文件查询",
    "how": "分别为 IPFS 的节点路由、内容提供者查询和数据块获取设计私密流程。按表规模和载荷大小选择不同种类的 PIR。",
    "cost": "推荐的私密节点路由配置每次约 295 KB、60 ms。大块内容获取明显更慢，不能把节点路由速度当作完整下载速度。",
    "url": "https://arxiv.org/abs/2405.17307",
    "links": [
      [
        102,
        "借鉴",
        "在一类内容获取场景中采用 FastPIR。"
      ],
      [
        100,
        "借鉴",
        "更大规模的内容块检索也评测并推荐了 SealPIR。"
      ]
    ],
    "tags": [],
    "main": true
  },
  {
    "id": 301,
    "n": "Pirex",
    "title": "Client-Efficient Online-Offline Private Information Retrieval",
    "y": 2025,
    "v": "PETS",
    "g": "prep",
    "s": "用两台服务器减少客户端下载和存储",
    "how": "在两台半诚实且不串通的服务器上运行离线与在线协议。主要用异或、伪随机函数和模运算，减少客户端保存和接收的数据。",
    "cost": "1 TB 数据库中检索 4 KB 记录约 55 ms。十亿级 4 KB 记录的配置只需下载 16 KB。下载量未包含上传流量。",
    "url": "https://petsymposium.org/popets/2025/popets-2025-0095.php",
    "links": [
      [
        22,
        "对照",
        "同属双服务器在线离线检索，Pirex 更关注客户端下载和存储。"
      ],
      [
        46,
        "对照",
        "以额外一台不串通服务器换取客户端成本优势。"
      ]
    ],
    "tags": [
      "多服务器",
      "客户端预处理"
    ],
    "main": true
  },
  {
    "id": 62,
    "n": "Plinko",
    "title": "Plinko: Single-Server PIR with Efficient Updates via Invertible PRFs",
    "y": 2025,
    "v": "EUROCRYPT",
    "g": "prep",
    "s": "改一条记录，只更新涉及它的提示",
    "how": "Piano 的提示记录了若干条数据的异或值。Plinko 改用可高效求逆的伪随机函数，能从一条记录反查哪些提示包含它，无需遍历客户端保存的全部提示。",
    "cost": "客户端可用空间为 r 时，双方合计每次摊销查询时间约为 N/r。修改一条记录的最坏更新时间为多对数级，以上省略对数因子。",
    "url": "https://eprint.iacr.org/2024/318",
    "links": [
      [
        46,
        "改进",
        "给 Piano 的提示查找加上逆向索引，减少扫描。"
      ],
      [
        35,
        "改进",
        "可逆伪随机函数也能用于 MIR 的提示结构。"
      ],
      [
        23,
        "对照",
        "在不同客户端存储预算下都接近时间与空间乘积下界。"
      ]
    ],
    "tags": [
      "单服务器",
      "客户端预处理",
      "动态更新"
    ],
    "main": true
  },
  {
    "id": 55,
    "n": "ShiftPIR",
    "title": "ShiftPIR: An Efficient PIR System with Gravity Shifting from Client to Server",
    "y": 2025,
    "v": "CCS",
    "g": "scan",
    "s": "客户端只发偏移量，服务器展开查询",
    "how": "提前上传种子密文。查询时客户端给出短偏移量，服务器通过密文旋转重建请求，并利用 GPU 并行计算，减轻低算力设备的负担。",
    "cost": "客户端处理时间降至微秒级，部分配置下端到端延迟约为 YPIR 的 1/26。客户端要提前上传种子，收益取决于服务器硬件与记录大小。",
    "url": "https://doi.org/10.1145/3719027.3765153",
    "links": [
      [
        54,
        "对照",
        "以 YPIR 为基准，优先优化客户端与网络开销。"
      ],
      [
        100,
        "借鉴",
        "借助同态旋转，在服务器端展开紧凑请求。"
      ]
    ],
    "tags": [
      "单服务器",
      "GPU 与硬件"
    ],
    "main": true
  },
  {
    "id": 56,
    "n": "SlicedPIR",
    "title": "SlicedPIR: Offloading Heavyweight Work with NTT",
    "y": 2025,
    "v": "CCS",
    "g": "app",
    "s": "只分发每台设备需要计算的多项式片段",
    "how": "用数论变换把多项式拆成可独立处理的点值。用户机器只处理自己的一片并回传简短结果，服务器用随机检验验证回答。",
    "cost": "与 DPIR 的私密消息基线相比，原型的网络用量减少超过 95%。仍依赖参与设备分担工作，性能受可用算力和网络影响。",
    "url": "https://doi.org/10.1145/3719027.3765154",
    "links": [
      [
        32,
        "改进",
        "沿用用户帮服务器计算的架构，减少分派和回收任务的通信。"
      ]
    ],
    "tags": [],
    "main": true,
    "adj": true
  },
  {
    "id": 125,
    "n": "SS-FHE 可更新 PIR",
    "title": "Efficient Updatable Private Information Retrieval From Simulatable Homomorphic Ciphertexts",
    "y": 2025,
    "v": "AsiaCCS",
    "g": "prep",
    "s": "用可模拟的同态密文支持更新",
    "how": "把可模拟的对称密钥全同态加密用于单服务器 PIR。完成预处理后，服务器可以继续更新数据库，同时减少客户端的工作量。",
    "cost": "作者介绍提到降低客户端负担，但未列出同一配置下的对比数据。",
    "url": "https://doi.org/10.1145/3708821.3733871",
    "links": [
      [
        62,
        "对照",
        "都处理数据变化，分别考察同态密文和可逆伪随机函数路线。"
      ]
    ],
    "tags": [
      "单服务器",
      "动态更新"
    ],
    "main": true,
    "more": "https://www.linkedin.com/posts/ynlin-crypto_asiaccs2025-cryptography-pir-activity-7366512415741550594-X0Sz"
  },
  {
    "id": 411,
    "n": "Suda",
    "title": "Suda: An Efficient and Secure Unbalanced Data Alignment Framework for Vertical Privacy-Preserving Machine Learning",
    "y": 2025,
    "v": "USENIX Security",
    "g": "app",
    "s": "双方只取共同样本的特征，供联合训练使用",
    "how": "用多项式求值做批量 PIR，再用插值把结果拆成双方各持的份额。两方数据量悬殊时，也能只保留交集所需特征，省去昂贵的安全洗牌。",
    "cost": "与文中基线相比，批量 PIR 的服务器速度最高提升至 11.53 倍。用于数据对齐时，通信量缩至此前的约 1/31 至 1/211。",
    "url": "https://www.usenix.org/conference/usenixsecurity25/presentation/song-lushan",
    "links": [
      [
        51,
        "对照",
        "同样把批量 PIR 与集合求交结合，Suda 直接输出供联合训练使用的特征份额。"
      ]
    ],
    "tags": [],
    "main": true,
    "adj": true
  },
  {
    "id": 57,
    "n": "Toss",
    "title": "Toss: Garbled PIR from Table-Only Stacking",
    "y": 2025,
    "v": "CCS",
    "g": "app",
    "s": "让安全两方计算中的查表更省带宽",
    "how": "把公开表的不同查找分支叠放进混淆电路。即便索引对参与计算的双方都保密，也能取出相应表项供后续计算。",
    "cost": "在 2²⁰ 行、每行 8 比特的实验中，通信量低于 logrow 的 1/31。在 100 Mbps 网络下，每秒查询次数从约 10.6 升至 81，计算仍需处理全表。",
    "url": "https://doi.org/10.1145/3719027.3744831",
    "links": [
      [
        11,
        "对照",
        "同在混淆电路中做私密访存，本工作聚焦公开表的通信成本。"
      ]
    ],
    "tags": [],
    "main": true,
    "adj": true
  },
  {
    "id": 66,
    "n": "TreePIR · 默克尔树",
    "title": "TreePIR: Efficient Private Retrieval of Merkle Proofs via Tree Colorings with Fast Indexing and Zero Storage Overhead",
    "y": 2025,
    "v": "S&P",
    "g": "app",
    "s": "给树节点分桶，一次取回整条默克尔证明",
    "how": "给树节点分色，让一条证明路径中需要读取的节点分散到不同桶。无需复制节点，就能用批量 PIR 隐藏查询的路径。",
    "cost": "在 2¹⁰–2²⁴ 个叶子的测试中，比概率批编码少约 2/3 存储，索引快 19–160 倍。收益依赖树形结构，和 2023 年同名协议不同。",
    "url": "https://doi.org/10.1109/SP61157.2025.00032",
    "links": [
      [
        100,
        "改进",
        "利用路径结构，替换通用概率批编码的冗余副本。"
      ],
      [
        22,
        "对照",
        "两篇名称相同，2023 年研究预处理，2025 年研究默克尔证明。"
      ]
    ],
    "tags": [],
    "main": true
  },
  {
    "id": 310,
    "n": "份额转换统一构造",
    "title": "Simplified PIR and CDS Protocols and Improved Linear Secret-Sharing Schemes",
    "y": 2025,
    "v": "TCC",
    "g": "multi",
    "s": "用份额转换简化多服务器协议的证明",
    "how": "把几种匹配向量协议都写成秘密份额之间的转换。对三台及以上服务器，不再需要用偏导数和插值多项式证明结果正确。",
    "cost": "保持已有 PIR 通信复杂度，主要贡献是简化证明。若能构造更短的宽松匹配向量，有望进一步缩短双服务器通信。",
    "url": "https://eprint.iacr.org/2024/1599",
    "links": [
      [
        300,
        "改进",
        "简化匹配向量与导数方案的正确性证明，通信量保持不变。"
      ],
      [
        113,
        "借鉴",
        "用同一框架重新解释 Dvir–Gopi 的双服务器构造。"
      ]
    ],
    "tags": [
      "多服务器"
    ],
    "main": true
  },
  {
    "id": 311,
    "n": "低噪声 LPN",
    "title": "Slightly Sublinear Trapdoor Hash Functions and PIR from Low-Noise LPN",
    "y": 2025,
    "v": "TCC",
    "g": "theory",
    "s": "基于低噪声 LPN，把通信降到次线性",
    "how": "先用低噪声的带噪奇偶学习问题（LPN）构造可压缩的陷门哈希，再将它用于 PIR。这里要求即使用准多项式时间也难以求解该问题。",
    "cost": "对 L 比特数据库，通信量为 L / 2^(Θ((log L)^(1−β)))。这一结果优于直接下载全库，但通信量的增长速度仍接近线性。",
    "url": "https://doi.org/10.1007/978-3-032-12287-2_10",
    "links": [
      [
        211,
        "对照",
        "从明确的低噪声 LPN 困难假设证明通信节省。"
      ]
    ],
    "tags": [],
    "main": true
  },
  {
    "id": 609,
    "n": "公开信道 PIR",
    "title": "PIR Over Wireless Channels: Achieving Privacy with Public Responses",
    "y": 2025,
    "v": "ISIT",
    "g": "multi",
    "s": "无线回复能被其他服务器听到，查询仍可保密",
    "how": "对共享的高斯噪声信道，用随机格编码同时处理信道噪声和查询隐私。允许好奇的服务器在传输过程中听到其他服务器的响应。",
    "cost": "在某些服务器接收信道强于用户信道的条件下，仍能实现正的私有检索速率。结果依赖论文的无线信道模型。",
    "url": "https://doi.org/10.1109/ISIT63088.2025.11195312",
    "links": [
      [
        104,
        "对照",
        "把独立通信链路改成可能被其他服务器听见的公共信道。"
      ]
    ],
    "tags": [],
    "main": true
  },
  {
    "id": 58,
    "n": "列表译码容错 PIR",
    "title": "List-Decodable Byzantine Robust PIR: Lower Communication Complexity, Higher Byzantine Tolerance, Smaller List Size",
    "y": 2025,
    "v": "ASIACRYPT",
    "g": "multi",
    "s": "即使多数服务器答错，候选表也能包含真值",
    "how": "客户端不再要求一次确定唯一答案，只要求得到一张包含正确答案的短表。两种多服务器构造都保证完全隐私，并给出表长上限。",
    "cost": "在允许多数响应服务器恶意的参数下，通信为 o(√N)。用户拿到的是候选集合，若要确定唯一答案，还需额外判据。",
    "url": "https://arxiv.org/abs/2506.17625",
    "links": [
      [
        14,
        "对照",
        "放宽唯一纠错要求，用列表译码提升可容忍的错误比例。"
      ],
      [
        44,
        "对照",
        "比较多数恶意时的候选列表与有限故障下的唯一恢复。"
      ],
      [
        126,
        "对照",
        "常规容错希望恢复唯一正确答案，列表解码改为给出包含答案的小集合。"
      ]
    ],
    "tags": [
      "多服务器",
      "验证与纠错"
    ],
    "main": true
  },
  {
    "id": 60,
    "n": "双高效 PIR 黑盒限制",
    "title": "Black Box Crypto is Useless for Doubly Efficient PIR",
    "y": 2025,
    "v": "EUROCRYPT",
    "g": "theory",
    "s": "只把密码工具当黑盒，能做到双高效吗？",
    "how": "研究数据库预处理用到秘密密钥的情形。作者发现，在只调用接口、不用内部结构的模型中，很多依赖强密码工具的构造，都能改写成只用单向函数的版本。",
    "cost": "论文排除了一类两轮协议，服务器在其中只按请求返回指定位置的数据。对更一般的方案，归约到单向函数仍不足以证明它们不存在。",
    "url": "https://doi.org/10.1007/978-3-031-91095-1_3",
    "links": [
      [
        202,
        "对照",
        "解释为什么仅把密码工具当作接口使用，难以复现依赖代数结构的构造。"
      ]
    ],
    "tags": [
      "双高效 PIR"
    ],
    "main": true
  },
  {
    "id": 306,
    "n": "可扩展多服务器 PIR",
    "title": "Scalable Multi-server Private Information Retrieval",
    "y": 2025,
    "v": "TCC",
    "g": "multi",
    "s": "服务器数量增长多慢，还能做到双高效？",
    "how": "设计三类信息论安全协议，分别均衡各项成本、优先压低通信，或优先压低在线通信与计算中的较大者。依赖多台服务器互不串通。",
    "cost": "前两类只要求服务器数量随 N 增大且没有固定上限，就能达到双高效。此前的信息论方案要求服务器数量增长得比 log N 更快。各方案的存储开销不同。",
    "url": "https://eprint.iacr.org/2024/765",
    "links": [
      [
        104,
        "对照",
        "将关注点由固定服务器数的通信量，扩展到随服务器数变化的多项成本。"
      ]
    ],
    "tags": [
      "多服务器",
      "双高效 PIR"
    ],
    "main": true
  },
  {
    "id": 309,
    "n": "多服务器双高效 PIR",
    "title": "Multi-Server Doubly Efficient PIR in the Classical Model and Beyond",
    "y": 2025,
    "v": "TCC",
    "g": "multi",
    "s": "允许服务器互相通信，在线开销还能降多少？",
    "how": "在不串通、查询时互不通信的模型下，服务器一次预处理后可反复回答请求。另讨论允许服务器间交流并保持全局状态时的优化。",
    "cost": "服务器之间不通信时，预处理开销为 N^(1+o(1))，查询为 N^o(1)。允许通信和共享全局状态后，超过三台服务器即可把在线通信量和时间降至 O(log³N)。",
    "url": "https://eprint.iacr.org/2024/829",
    "links": [
      [
        202,
        "对照",
        "把单服务器的双高效目标扩展到信息论安全的多服务器场景。"
      ],
      [
        203,
        "对照",
        "分析不通信模型的算法与预处理下界之间的差距。"
      ]
    ],
    "tags": [
      "多服务器",
      "服务器预处理",
      "双高效 PIR"
    ],
    "main": true
  },
  {
    "id": 601,
    "n": "多重图复制",
    "title": "Private Information Retrieval on Multigraph-Based Replicated Storage",
    "y": 2025,
    "v": "ISIT",
    "g": "multi",
    "s": "同一对节点存多份文件时的最优下载率",
    "how": "把服务器看成图的顶点，文件是连接两个存储节点的边。用平行边表示同一对节点持有多个文件，分析哪些复制布局能提高下载效率。",
    "cost": "对多重路径图且顶点数为偶数的情形，论文给出的上下界相等，确定了这一类存储布局的最优下载率。",
    "url": "https://doi.org/10.1109/ISIT63088.2025.11195342",
    "links": [
      [
        104,
        "对照",
        "把每台服务器拥有全库改成一份文件只存在两个节点上。"
      ]
    ],
    "tags": [
      "多服务器"
    ],
    "main": true
  },
  {
    "id": 63,
    "n": "弱编程隐私 PRF",
    "title": "Pseudorandom Functions with Weak Programming Privacy and Applications to Private Information Retrieval",
    "y": 2025,
    "v": "EUROCRYPT",
    "g": "prep",
    "s": "仅靠单向函数，把在线通信压至多对数级",
    "how": "允许伪随机函数对指定输出位置提供较弱的隐藏保证，再通过协议设计保护查询。客户端和服务器都要预处理，额外的存储空间换来了更短的在线请求。",
    "cost": "双服务器总通信或单服务器在线通信为多对数级。单服务器离线带宽和客户端空间约为 N^(1/2+ε)，服务器空间 N^(1+ε)。",
    "url": "https://eprint.iacr.org/2025/300",
    "links": [
      [
        40,
        "改进",
        "仍然只依赖单向函数，将通信从四次方根级降到多对数级。代价是服务器需要更多存储空间。"
      ],
      [
        39,
        "对照",
        "单服务器仍需后台通信，因此与总带宽下界相容。"
      ]
    ],
    "tags": [],
    "main": true
  },
  {
    "id": 605,
    "n": "弱隐私检索构造",
    "title": "Sun-Jafar-Type Schemes for Weak Private Information Retrieval",
    "y": 2025,
    "v": "ISIT",
    "g": "multi",
    "s": "多查几份无关文件，能多保护多少隐私？",
    "how": "让参与查询的非目标文件数随机变化，量化泄露程度和下载率的关系。分别考虑副本、纠删码及允许部分服务器串通的场景。",
    "cost": "按互信息和最大泄露两种度量给出可达到的下载率。放宽隐私能减少下载，两种指标与差分隐私的 ε 不能直接换算。",
    "url": "https://doi.org/10.1109/ISIT63088.2025.11195228",
    "links": [
      [
        119,
        "对照",
        "同样允许有限泄露，改用互信息和最大泄露刻画风险。"
      ]
    ],
    "tags": [
      "多服务器"
    ],
    "main": true
  },
  {
    "id": 305,
    "n": "恶意 PIR 的安全定义",
    "title": "On the Definition of Malicious Private Information Retrieval",
    "y": 2025,
    "v": "ITC",
    "g": "verify",
    "s": "用户一旦中止，服务器会猜出所查内容吗？",
    "how": "一种定义逐条要求隐私、正确性和可检错，另一种要求整个过程能由理想协议模拟。如果用户发现错误就中止，前一种定义可能漏掉服务器从中止行为推断目标的风险。",
    "cost": "要求每次都能恢复正确结果时，两种定义等价。允许中止时，论文修改了 TCC 2022 的转换方法，使之满足更强的模拟安全定义。",
    "url": "https://doi.org/10.4230/LIPIcs.ITC.2025.8",
    "links": [
      [
        14,
        "改进",
        "指出原有检测错误的编译方法在模拟安全下的缺口，并给出修改。"
      ],
      [
        37,
        "对照",
        "同样关注中止泄露，这里讨论多服务器的定义。"
      ]
    ],
    "tags": [
      "验证与纠错"
    ],
    "main": true
  },
  {
    "id": 610,
    "n": "拜占庭对称 PIR 容量",
    "title": "The Asymptotic Capacity of Byzantine Symmetric Private Information Retrieval and its Consequences",
    "y": 2025,
    "v": "ISIT",
    "g": "multi",
    "s": "抵抗恶意服务器串通，同时保护未查询的记录",
    "how": "研究恶意服务器在查询前后都能共享信息的模型。要求用户隐藏查询目标，同时不能从检索结果获知其他记录，分析可达到的最佳下载率。",
    "cost": "当消息数趋于无穷时，论文给出下载率上界，并构造达到上界的协议。该容量取决于论文采用的恶意服务器定义。",
    "url": "https://doi.org/10.1109/ISIT63088.2025.11195356",
    "links": [
      [
        118,
        "对照",
        "除了处理错误回答，还要防止用户获知其他数据，因此容量模型不同。"
      ]
    ],
    "tags": [
      "多服务器",
      "验证与纠错"
    ],
    "main": true
  },
  {
    "id": 64,
    "n": "提示迁移与时空权衡",
    "title": "Single-Server Client Preprocessing PIR with Tight Space-Time Trade-Off",
    "y": 2025,
    "v": "EUROCRYPT",
    "g": "prep",
    "s": "提示用完后，把其中的记录迁到别处",
    "how": "每查一次，就会用掉一条提示。客户端把其中的记录迁入其他提示，用小域伪随机置换和迁移表跟踪记录位置。用户可以根据存储预算调节查询成本。",
    "cost": "若每条记录占 w 比特，每次查询平均读取 T 项，客户端需要 O((N/T)(log N+w)) 比特空间。当 w 至少为对数级时，空间与读取次数的乘积在常数因子内达到下界。",
    "url": "https://eprint.iacr.org/2024/1845",
    "links": [
      [
        23,
        "对照",
        "将 Yeo 的下界推广到多比特记录，并给出相匹配的构造。"
      ],
      [
        62,
        "对照",
        "同样允许调节空间，用提示迁移优化服务器探测次数。"
      ]
    ],
    "tags": [
      "单服务器",
      "客户端预处理"
    ],
    "main": true,
    "alias": "WR-PIR Wang Ren"
  },
  {
    "id": 61,
    "n": "放宽代数同态加密",
    "title": "On Algebraic Homomorphic Encryption and Its Applications to Doubly-Efficient PIR",
    "y": 2025,
    "v": "EUROCRYPT",
    "g": "theory",
    "s": "放宽对密文结构的要求，减少内存访问",
    "how": "先证明严格代数同态加密的密文环存在大小下界，再允许较弱的代数结构。用一种可归约到标准环上带误差学习问题的变体实现。",
    "cost": "在作者的双高效 PIR 实验中，较此前实现运行速度提升超过 4 倍，内存访问次数降到不足 1/8。仍要进行服务器预处理。",
    "url": "https://eprint.iacr.org/2024/1307",
    "links": [
      [
        202,
        "改进",
        "替换 LMW 双高效构造所需的代数同态加密。"
      ],
      [
        302,
        "改进",
        "在早期实现基础上继续减少运行和访存开销。"
      ]
    ],
    "tags": [
      "服务器预处理",
      "双高效 PIR"
    ],
    "main": true
  },
  {
    "id": 608,
    "n": "泄露指数优化",
    "title": "Optimizing Leaky Private Information Retrieval Codes to Achieve O(log K) Leakage Ratio Exponent",
    "y": 2025,
    "v": "ISIT",
    "g": "multi",
    "s": "固定下载量时，泄露指数只随消息数对数增长",
    "how": "用纯差分隐私参数衡量泄露，给不同重量的随机密钥分配不同概率，让含较少非零位的密钥更常出现，平衡下载成本与隐私损失。",
    "cost": "固定下载成本时，泄露指数从此前方案随消息数 K 线性增长降到 O(log K)。该方案仍允许隐私泄露。",
    "url": "https://arxiv.org/abs/2501.12310",
    "links": [
      [
        119,
        "对照",
        "在泄露可调的模型下，进一步优化消息数量增加时的隐私损失。"
      ]
    ],
    "tags": [],
    "main": true
  },
  {
    "id": 607,
    "n": "线性规划构造 PIR",
    "title": "A Linear Programming Approach to Private Information Retrieval",
    "y": 2025,
    "v": "ISIT",
    "g": "multi",
    "s": "用线性规划设计只需加法的 PIR",
    "how": "把可下载的数据组合写成线性规划，每个系数只能是 0 或 1。由此寻找只需相加的查询组合，单文件与多文件检索都能建模。",
    "cost": "不需要乘法，二元域也适用。优化目标限于这类只做加法的协议，部分参数下的下载效率超过已有构造。",
    "url": "https://arxiv.org/abs/2501.12286",
    "links": [
      [
        104,
        "对照",
        "把加法组合的设计问题交给线性规划，在给定参数下搜索协议。"
      ]
    ],
    "tags": [],
    "main": true
  },
  {
    "id": 59,
    "n": "通用恶意安全编译器",
    "title": "Malicious Security for PIR (Almost) for Free",
    "y": 2025,
    "v": "CRYPTO",
    "g": "verify",
    "s": "用纠错码应对服务器恶意作答",
    "how": "先把数据库编码，再用普通 PIR 多次读取可局部解码的码字。这样可以检查回答是否一致，并防止服务器利用用户是否中止来推断查询目标。",
    "cost": "无需额外密码假设。若底层采用 STOC 2023 的双高效 PIR，在线通信量和双方计算量仍是多对数级。实际运行时仍需编码和多次读取。",
    "url": "https://eprint.iacr.org/2024/964",
    "links": [
      [
        27,
        "借鉴",
        "沿用查询一致性与选择性失败隐私的目标。"
      ],
      [
        202,
        "借鉴",
        "以双高效 PIR 为底层，同时获得恶意安全和多对数在线开销。"
      ],
      [
        53,
        "对照",
        "VeriSimplePIR 着重减少诚实服务器的额外计算，这里的转换方法可以搭配不同的底层 PIR。"
      ]
    ],
    "tags": [
      "验证与纠错"
    ],
    "main": true,
    "alias": "另一版本题名为 Malicious Security Comes (almost) for Free in Private Information Retrieval。",
    "version": "另一版本题名为 Malicious Security Comes (almost) for Free in Private Information Retrieval。"
  },
  {
    "id": 304,
    "n": "随机索引的通信界",
    "title": "Information-Theoretic Random-Index PIR",
    "y": 2025,
    "v": "ITC",
    "g": "multi",
    "s": "私下随机抽一条，通信量可降至次线性",
    "how": "研究客户端只接收消息、随机获得一条记录的场景。给出双服务器信息论安全的一轮构造和相应通信限制，可用于匿名抽选。",
    "cost": "先前 SimpleMSRPIR 约传 N/2 比特。新方案达到次线性通信，并证明一轮双服务器至少需要 Ω(√N) 通信。",
    "url": "https://doi.org/10.4230/LIPIcs.ITC.2025.5",
    "links": [
      [
        8,
        "改进",
        "沿用随机索引模型，给出更低的一轮通信上界。"
      ]
    ],
    "tags": [],
    "main": true
  },
  {
    "id": 70,
    "n": "ASL-PIR",
    "title": "Dishonest-Majority Secure Computation via PIR-Authenticated Multiplication Triples",
    "y": 2026,
    "v": "CRYPTO",
    "g": "app",
    "s": "用一次稀疏检索核验一组乘法",
    "how": "多方安全计算需要大量随机乘法三元组。作者只认证生成它们的少量非零位置和值，再用带认证的稀疏线性 PIR 检查计算结果。",
    "cost": "两方布尔计算、统计安全参数 40 时，对比用相关性生成器直接产生认证三元组，论文估算计算快 3–8 倍，通信相近。",
    "url": "https://doi.org/10.1007/978-3-032-35418-1_15",
    "links": [
      [
        105,
        "借鉴",
        "两方检索可用分布式点函数，把要查的位置拆成两份隐藏。"
      ]
    ],
    "tags": [],
    "main": true,
    "adj": true
  },
  {
    "id": 74,
    "n": "BALANCED-PIR",
    "title": "Single-Server Stateful PIR with Verifiability and Balanced Efficiency",
    "y": 2026,
    "v": "S&P",
    "g": "verify",
    "s": "提示不足时，秘密切换到备用查询",
    "how": "多数查询用快速方案。若对应的提示不够，就改用较慢但能保证成功的备用方案，服务器无法判断用户何时切换。可验证版还会核对全库摘要和每次查询的结果。",
    "cost": "约 100 万条记录、每条 8 B 时，基础版客户端存储 0.2 MB，每次摊销计算 0.2 ms，通信 11.14 KB。可验证版的摊销计算量仍为次线性。",
    "url": "https://doi.org/10.1109/SP63933.2026.00019",
    "links": [
      [
        64,
        "借鉴",
        "只有快速方案缺少提示时，才启用 Wang 与 Ren 的低存储方案。"
      ],
      [
        53,
        "对照",
        "用有状态的次线性查询支持验证，缓解 VeriSimplePIR 的存储与全库计算负担。"
      ]
    ],
    "tags": [
      "单服务器",
      "客户端预处理",
      "验证与纠错"
    ],
    "main": true
  },
  {
    "id": 78,
    "n": "BKPIR",
    "title": "BKPIR: Keyword PIR for Private Boolean Retrieval",
    "y": 2026,
    "v": "NDSS",
    "g": "batch",
    "s": "一次查询支持多个关键词的与、或、非",
    "how": "给每个词配一条位向量，出现过这个词的文档对应位置为 1。服务器在密文上匹配词，再把各词的位向量按查询条件组合。一台服务器、一轮交互即可返回结果。",
    "cost": "设 m 为不同值总数，相比展开重复键值对的做法，底层 MMKPIR 的响应最多缩至 1/m。布尔组合还需要额外的密文运算。",
    "url": "https://www.ndss-symposium.org/ndss-paper/bkpir-keyword-pir-for-private-boolean-retrieval/",
    "links": [
      [
        17,
        "借鉴",
        "沿用恒重码的密文相等测试，把单值匹配扩展到文档集合。"
      ],
      [
        28,
        "对照",
        "SparsePIR 处理稀疏键空间，BKPIR 重点解决一词多文档及布尔组合。"
      ]
    ],
    "tags": [
      "单服务器",
      "关键词检索"
    ],
    "main": true
  },
  {
    "id": 403,
    "n": "Cohort",
    "title": "Cohort: Decentralized PIR",
    "y": 2026,
    "v": "SOSP",
    "g": "multi",
    "s": "部分节点作恶时仍能取回数据，还能公开举证",
    "how": "把纠错直接嵌入 BGV 同态加密，分散存储和查询负载。客户端能提交公开可验证的错误证明，系统可在不曝光所查记录的情况下剔除作恶节点。",
    "cost": "最多 25% 的服务器返回恶意响应时仍可恢复正确记录。原型从 2 GB 库取 16 KB 数据耗时低于 170 ms。",
    "url": "https://doi.org/10.1145/3830418.3843910",
    "links": [
      [
        44,
        "对照",
        "都将容错与私有检索结合。Cohort 还允许公开证明服务器作恶，用于去中心化部署。"
      ]
    ],
    "tags": [
      "多服务器",
      "验证与纠错"
    ],
    "main": true
  },
  {
    "id": 407,
    "n": "Conflux",
    "title": "Conflux: A High-Performance Keyword Private Retrieval System for Dynamic Datasets",
    "y": 2026,
    "v": "HPCA",
    "g": "batch",
    "s": "按关键词私密查询时，数据库仍可增删记录",
    "how": "先在隐藏检索目标的情况下筛出候选，再精确取值。将异构加速器和可计算存储设备结合，减少扫描全库时搬运数据的成本。",
    "cost": "支持在线插入、删除和更新。在论文的异构硬件与测试负载下，查询处理速度最高达到对比方法的 2.64 倍。",
    "url": "https://doi.org/10.1109/HPCA68181.2026.11408617",
    "links": [
      [
        21,
        "对照",
        "同样按键查询，Conflux 重点解决库频繁变化及存储读写压力。"
      ]
    ],
    "tags": [
      "动态更新",
      "关键词检索",
      "GPU 与硬件"
    ],
    "main": true
  },
  {
    "id": 500,
    "n": "FROST / RePIR",
    "title": "Efficient Single-Round Obfuscation of Search and Result Patterns in Searchable Encryption",
    "y": 2026,
    "v": "CCS",
    "g": "app",
    "s": "减少重复搜索时泄露的查询与结果规律",
    "how": "为私有数据库构造可重新随机化的 RePIR。服务器把每次取出的加密索引重新遮蔽，再对搜索结果施加差分隐私噪声，减少反复查询暴露的规律。",
    "cost": "只需一轮交互。论文中完整的 FROST 搜索比差分隐私基线 OSSE 快 460–10,012 倍。该比较针对带噪搜索，并非普通 PIR 的加速倍数。",
    "url": "https://eprint.iacr.org/2026/1471",
    "links": [
      [
        29,
        "借鉴",
        "沿用 SimplePIR 的矩阵运算思路，改由服务器保存经过遮蔽的提示。"
      ],
      [
        16,
        "对照",
        "差分隐私用于保护搜索结果的规律，区别于隐藏整批请求的频数。"
      ]
    ],
    "tags": [],
    "main": true,
    "adj": true
  },
  {
    "id": 122,
    "n": "GPIR",
    "title": "GPIR: Enabling Practical Private Information Retrieval with GPUs",
    "y": 2026,
    "v": "ICS",
    "g": "scan",
    "s": "把同态检索分到多张显卡上并行计算",
    "how": "重新安排数据布局和 GPU 计算流水线，减少数据搬移，再将数据库分片放到多张显卡，支持大于单卡显存的库。",
    "cost": "在论文的 GPU 基准中，相比 PIRonGPU 吞吐最多提高 297.2 倍。加速比取决于显卡、规模及实现，不能换算成 CPU 单核性能。",
    "url": "https://doi.org/10.1145/3797905.3807844",
    "links": [
      [
        18,
        "对照",
        "CIP-PIR 用 GPU 做多服务器异或计算，GPIR 优化的是格密码运算和多卡分片。"
      ]
    ],
    "tags": [
      "GPU 与硬件"
    ],
    "main": true
  },
  {
    "id": 73,
    "n": "InsPIRe",
    "title": "InsPIRe: Communication-Efficient PIR with Server-Side Preprocessing",
    "y": 2026,
    "v": "S&P",
    "g": "scan",
    "s": "免下载提示，同时缩小密钥和请求",
    "how": "用 InspiRING 把多份 LWE 密文打包进环密文。只用两张换钥矩阵，大部分运算可由服务器提前完成，再用同态多项式挑出目标。",
    "cost": "与 YPIR 相比，密钥大小约为原来的 1/5，在线查询通信量最多减少 50%，吞吐最高提升 25%。结果取决于数据库的布局。",
    "url": "https://doi.org/10.1109/SP63933.2026.00061",
    "links": [
      [
        54,
        "改进",
        "保留服务器独立预处理，重做密文打包和第二层选取，降低密钥与查询开销。"
      ],
      [
        29,
        "对照",
        "SimplePIR 要求客户端先下载提示，InsPIRe 将相关计算留在服务器上。"
      ]
    ],
    "tags": [
      "单服务器",
      "服务器预处理",
      "免下载数据库提示"
    ],
    "main": true
  },
  {
    "id": 124,
    "n": "iSimplePIR",
    "title": "Incremental Single-Server Private Information Retrieval",
    "y": 2026,
    "v": "ePrint",
    "g": "prep",
    "s": "只刷新发生变化的单元格",
    "how": "为 SimplePIR 构造细到单条记录的增量预处理。修改散布在许多行时，可以只更新受影响的数据，减少重做整行的工作。",
    "cost": "1 GB 库按列更新 1% 时，单条目版本所需的预处理计算量约为按行更新版的 1/224，通信量和费用各约为其 1/4.2。",
    "url": "https://eprint.iacr.org/2026/030",
    "links": [
      [
        29,
        "改进",
        "将原有的数据库相关提示改为按条目增量更新。"
      ]
    ],
    "tags": [
      "单服务器",
      "客户端预处理",
      "动态更新"
    ],
    "main": false,
    "status": "预印本 · 会议归属未核实"
  },
  {
    "id": 600,
    "n": "itAPIR",
    "title": "Information-Theoretic Authenticated PIR: From PIR-RV To APIR",
    "y": 2026,
    "v": "ISIT",
    "g": "verify",
    "s": "验证失败也不能泄露用户查了哪一项",
    "how": "用户能识别错误回答，还不等于查询目标受到了保护。服务器也许能从用户是否拒绝回答推断用户查了什么。论文给出从结果验证到信息论安全认证检索的转换。",
    "cost": "如果结果验证协议满足文中的附加条件，转换后不会增加通信量或计算量。",
    "url": "https://arxiv.org/abs/2604.22505",
    "links": [
      [
        27,
        "对照",
        "把防止选择性失败的要求放到信息论模型中研究。"
      ],
      [
        215,
        "借鉴",
        "把带结果验证的 PIR 作为构造带认证 PIR 的出发点。"
      ]
    ],
    "tags": [
      "验证与纠错"
    ],
    "main": true
  },
  {
    "id": 406,
    "n": "IVE",
    "title": "IVE: An Accelerator for Single-Server Private Information Retrieval Using Versatile Processing Elements",
    "y": 2026,
    "v": "HPCA",
    "g": "scan",
    "s": "一次读入数据，供多个用户并行查询",
    "how": "用专用加速器在内存中处理同态 PIR。把不同客户端的请求放在一起运行，借助片上缓存反复利用同一批数据，减轻大数据库的读写压力。",
    "cost": "作者在选定工作负载下报告，吞吐最高为此前同态 PIR 硬件方案的 1,275 倍。收益依赖专用硬件、大容量内存和多个客户端并发。",
    "url": "https://doi.org/10.1109/HPCA68181.2026.11408461",
    "links": [
      [
        18,
        "对照",
        "两者都用硬件加速查询，IVE 选择专用处理单元，并让多个客户端共摊数据读取。"
      ]
    ],
    "tags": [
      "单服务器",
      "GPU 与硬件"
    ],
    "main": true
  },
  {
    "id": 405,
    "n": "NTPIR",
    "title": "NTPIR: Efficient Silent-Preprocessing PIR using NTRU",
    "y": 2026,
    "v": "CCS",
    "g": "scan",
    "s": "先打包再转换密文，缩小服务器中间结果",
    "how": "在环 LWE 下先做打包，再换成只含一个环元素的 NTRU 密文，并把选列与响应打包合并。服务器可以独立预处理，客户端无需预先下载提示。",
    "cost": "1–8 GB 库上，服务器在线速度最高为 InsPIRe⁽²⁾ 的 1.81 倍。8 GB、高吞吐配置中达到 8,609 MB/s，比该基线快 38%。",
    "url": "https://eprint.iacr.org/2026/1910",
    "links": [
      [
        73,
        "对照",
        "同样允许服务器独立预处理。NTPIR 用 NTRU 缩小中间数据，在论文中与 InsPIRe⁽²⁾ 比较。"
      ],
      [
        54,
        "借鉴",
        "延续先做 LWE 检索再打包的思路，改变后半段密文的表示方式。"
      ]
    ],
    "tags": [
      "单服务器",
      "服务器预处理",
      "免下载数据库提示"
    ],
    "main": true,
    "more": "https://www.sigsac.org/ccs/CCS2026/program/accepted-papers.html"
  },
  {
    "id": 123,
    "n": "PIR-DSN",
    "title": "PIR-DSN: A Decentralized Storage Network Supporting Private Information Retrieval",
    "y": 2026,
    "v": "INFOCOM",
    "g": "app",
    "s": "把文件标识映射为紧凑下标，再做私密检索",
    "how": "将文件标识符变成紧凑下标，使分布式存储能在单服务器或多服务器上执行 PIR，并利用多份副本处理错误回复。",
    "cost": "论文与三个存储系统比较，上传和删除开销相近，检索延迟有所提高但吞吐仍可比。需要维护映射和副本。",
    "url": "https://doi.org/10.1109/INFOCOM59046.2026.11571219",
    "links": [
      [
        65,
        "对照",
        "Peer2PIR 隐藏在 IPFS 中寻找文件的过程。PIR-DSN 还要处理去中心化存储中的文件映射和副本容错。"
      ]
    ],
    "tags": [
      "多服务器"
    ],
    "main": true
  },
  {
    "id": 121,
    "n": "Pirouette",
    "title": "Pirouette: Query Efficient Single-Server PIR",
    "y": 2026,
    "v": "PETS",
    "g": "scan",
    "s": "查 2²⁵ 条记录，请求只用 36 B",
    "how": "服务端从收到的 LWE 密文分量中提取后续同态运算所需的输入。基础方案不要求客户端预先下载针对特定数据库的提示。",
    "cost": "2²⁵ 条记录时请求仅 36 B，单核服务端计算用时约为 Respire 的 2 倍。36 B 指请求，不含响应。",
    "url": "https://doi.org/10.56553/popets-2026-0045",
    "links": [
      [
        34,
        "对照",
        "同样查询 2²⁵ 条记录，Pirouette 发出的请求比 Respire 小，单核服务器计算耗时约为两倍。"
      ]
    ],
    "tags": [
      "单服务器",
      "免下载数据库提示"
    ],
    "main": true
  },
  {
    "id": 410,
    "n": "Pisces",
    "title": "Pisces: Cryptography-based Private Retrieval-Augmented Generation with Dual-Path Retrieval",
    "y": 2026,
    "v": "ICLR",
    "g": "app",
    "s": "用私密检索为生成模型提供文档片段",
    "how": "分别按语义和关键词选出相关片段，再用批量 PIR 把每个片段拆成双方各持一份的秘密份额。后续推理可用这些份额继续计算。",
    "cost": "大规模数据集上，语义检索先筛后排比直接精排省时 41.21%，上、下行开销均降 68.77%。这是检索环节的收益。",
    "url": "https://proceedings.iclr.cc/paper_files/paper/2026/hash/6529ad2d7e2cf7bbc76785684b794d57-Abstract-Conference.html",
    "links": [
      [
        411,
        "借鉴",
        "直接调用 Suda 的批量 PIR-to-share，把高分片段分给检索双方。"
      ],
      [
        312,
        "对照",
        "PACMANN 将 PIR 用于私有向量近邻搜索。Pisces 同时做语义和关键词检索，并连接生成模型。"
      ]
    ],
    "tags": [],
    "main": true,
    "adj": true
  },
  {
    "id": 79,
    "n": "PRC 匿名凭证撤销",
    "title": "Do You Need a Receipt? Anonymous Credential Revocation at Continental Scale via Private Record Certification",
    "y": 2026,
    "v": "USENIX Security",
    "g": "app",
    "s": "证明凭证仍有效，同时隐藏查询目标",
    "how": "多个撤销机构用 PIR 与安全计算协作，为隐藏的记录签发证明。持有人可以实时出示有效状态，其他用户不必随每次撤销更新凭证。",
    "cost": "超过 10 亿条凭证时，原型一次证明请求仍低于 1 秒。处理 100 万次请求，每台服务器的在线成本估算约 2.5 美元。",
    "url": "https://www.usenix.org/conference/usenixsecurity26/presentation/edalatnejad",
    "links": [
      [
        27,
        "对照",
        "认证 PIR 让查询者核验返回值。这里还要向第三方出示选中记录的有效证明。"
      ]
    ],
    "tags": [],
    "main": true,
    "adj": true
  },
  {
    "id": 400,
    "n": "PRIMUS / PRIMUS++",
    "title": "PRIMUS: Preprocessing Private Information Retrieval for Lightweight Clients",
    "y": 2026,
    "v": "ASIACRYPT",
    "g": "prep",
    "s": "服务器代存大部分提示，客户端按需取回",
    "how": "用只能读一次且隐藏访问位置的数组保存提示和替补数据。客户端按需取回状态片段，服务器仍可让所有客户端共享原始数据库。",
    "cost": "128 GB 库上，PRIMUS++ 客户端存 20–30 MB，局域网查询约 34–42 ms。32 B 记录的在线通信低于 100 KB，服务器需代存私有状态。",
    "url": "https://doi.org/10.1007/978-3-032-45153-8_10",
    "links": [
      [
        46,
        "改进",
        "PRIMUS 改造 Piano，把部分客户端状态移到服务器并隐藏读取位置。"
      ],
      [
        40,
        "改进",
        "PRIMUS++ 进一步改造 QuarterPIR，仅取局部历史，通信约为 n 的四次方根，忽略对数项。"
      ]
    ],
    "tags": [
      "单服务器",
      "客户端预处理"
    ],
    "main": true
  },
  {
    "id": 80,
    "n": "SPIRIT",
    "title": "SPIRIT: Batch Hintless Single-Server PIR via Stateful Ciphertext Conversion",
    "y": 2026,
    "v": "USENIX Security",
    "g": "batch",
    "s": "整批查询只做一次密钥展开",
    "how": "把昂贵的密钥展开做一次，在同批多次检索中复用。还可让多个响应共享中间表示，再压进一份密文，不必预传数据库提示。",
    "cost": "在 512 MB 库中一次取 256 条记录，每条 256 B。基础版服务器用时 2.8 秒，在线通信 12.4 MB。压缩回复后通信降至 4.5 MB，耗时升至 8.4 秒。",
    "url": "https://www.usenix.org/conference/usenixsecurity26/presentation/zhang-zhou",
    "links": [
      [
        38,
        "改进",
        "将无提示查询中的逐条密文转换改成批内复用，降低重复计算。"
      ],
      [
        54,
        "对照",
        "同组批量实验中，YPIR 为 16.6 秒和 10.2 MB，可按时间和流量选择配置。"
      ]
    ],
    "tags": [
      "单服务器",
      "免下载数据库提示",
      "批量查询"
    ],
    "main": true
  },
  {
    "id": 76,
    "n": "VIA",
    "title": "VIA: Communication-Efficient Single-Server Private Information Retrieval",
    "y": 2026,
    "v": "S&P",
    "g": "scan",
    "s": "愿意先传密钥，就能再省在线通信量",
    "how": "用两级密文选择和 LWE 到环密文的转换来压缩查询。VIA 无需离线通信，VIA-C 预传密钥后进一步省流量，VIA-B 可批查。",
    "cost": "32 GB 库上，VIA 在线约 690 KB、吞吐 3.11 GB/s。VIA-C 先传 14.8 MB，在线降至 2.1 KB，吞吐为 1.58 GB/s。",
    "url": "https://doi.org/10.1109/SP63933.2026.00086",
    "links": [
      [
        54,
        "对照",
        "32 GB 测试中 VIA 的在线通信约为 YPIR 的 1/3.7，吞吐则从 4.52 降至 3.11 GB/s。"
      ]
    ],
    "tags": [
      "单服务器",
      "免下载数据库提示",
      "批量查询"
    ],
    "main": true
  },
  {
    "id": 77,
    "n": "ZELDA",
    "title": "ZELDA: Efficient Multi-Server Preprocessing PIR with Unconditional Security",
    "y": 2026,
    "v": "S&P",
    "g": "multi",
    "s": "多台服务器分担查询，无需计算困难假设",
    "how": "客户端预存若干随机集合的异或值，多个不串通的服务器各自补齐查询所需的数据。方案可按服务器数量调整，查询时无需再嵌套其他 PIR。",
    "cost": "在 128 GB 库、1 KB 记录、1 Gbps 网络、往返 10 ms 时，ZELDA 响应约 35 ms，QuarterPIR 约 55 ms。ZELDA 每次查询后要做更多离线维护。",
    "url": "https://doi.org/10.1109/SP63933.2026.00021",
    "links": [
      [
        50,
        "改进",
        "去掉嵌套的底层 PIR，改善多服务器带宽和客户端空间的渐近开销。"
      ],
      [
        39,
        "改进",
        "统一框架在双服务器参数下也降低客户端计算量。"
      ],
      [
        40,
        "对照",
        "在论文的光纤网络测试下响应更快，但每次查询后的维护成本更高。"
      ]
    ],
    "tags": [
      "多服务器",
      "客户端预处理"
    ],
    "main": true
  },
  {
    "id": 81,
    "n": "ZipPIR",
    "title": "ZipPIR: High-throughput Single-server PIR without Client-side Storage",
    "y": 2026,
    "v": "USENIX Security",
    "g": "scan",
    "s": "首轮上传公钥，后续由服务器维护提示",
    "how": "将 SimplePIR 的 LWE 密文压成更小的 Paillier 密文，昂贵工作留到离线阶段。客户端初次上传公钥等信息，此后服务器可以自行更新提示。",
    "cost": "论文报告吞吐超过 2 GB/s。1 GB 库上服务器为每个客户端保存不到 200 KB 状态，客户端无需常驻数据库提示，仍需保留密钥。",
    "url": "https://www.usenix.org/conference/usenixsecurity26/presentation/mahdavi",
    "links": [
      [
        29,
        "改进",
        "保留快速矩阵乘法，用 Paillier 压缩去掉客户端的大型数据库提示。"
      ],
      [
        54,
        "对照",
        "YPIR 无需离线通信，ZipPIR 允许初始公钥交换，换取服务器自行维护提示。"
      ]
    ],
    "tags": [
      "单服务器",
      "服务器预处理",
      "免下载数据库提示",
      "动态更新"
    ],
    "main": true
  },
  {
    "id": 602,
    "n": "不切分文件的图 PIR",
    "title": "Private Information Retrieval for Graph-based Replication with Minimal Subpacketization",
    "y": 2026,
    "v": "ISIT",
    "g": "multi",
    "s": "文件无需切分也能在图上私密查询",
    "how": "对星形图单独设计查询，对一般图用独立集分解组织请求。每份文件只需一个数据单元，避免文件太小而无法套用高切分方案。",
    "cost": "切分数为 1。星形图上优于此前低切分构造，一般构造用于完全图时下载率低于已有专用方案。",
    "url": "https://doi.org/10.1109/ISIT62367.2026.11654176",
    "links": [
      [
        601,
        "对照",
        "同样处理图上的复制布局，进一步把每份文件的切分数固定在最低值。"
      ]
    ],
    "tags": [
      "多服务器"
    ],
    "main": true
  },
  {
    "id": 611,
    "n": "任意串通下的消息长度",
    "title": "On the Optimal Message Size in PIR Under Arbitrary Collusion Patterns",
    "y": 2026,
    "v": "ISIT",
    "g": "multi",
    "s": "达到最高下载率需要多长的消息？",
    "how": "用集合描述哪些服务器可以串通，再以覆盖这些集合所需的最少节点数量为工具，推导高下载率协议对单条消息大小的要求。",
    "cost": "对达到容量的均匀可分解协议给出消息长度下界。在两类环形连续串通模式下，另有构造恰好达到该界。",
    "url": "https://arxiv.org/abs/2601.18440",
    "links": [
      [
        45,
        "对照",
        "同样考虑服务器串通，这里给定串通结构，研究达到容量需要的最小消息长度。"
      ]
    ],
    "tags": [
      "多服务器"
    ],
    "main": true
  },
  {
    "id": 408,
    "n": "份额转换的局限",
    "title": "Private Information Retrieval: Share Conversions vs Decoding Polynomials",
    "y": 2026,
    "v": "CRYPTO",
    "g": "multi",
    "s": "改用份额转换，最少还要几台服务器？",
    "how": "研究匹配向量 PIR 中两种从服务器应答恢复数据的方法。证明在域特征不整除模数时，能做份额转换，就能构造相应的稀疏解码多项式。",
    "cost": "模数由 r 个不同素数相乘时，相应转换至少需 r+1 方。对文中讨论的 Alon 等人协议，仅靠这种替换最多省常数倍通信。",
    "url": "https://doi.org/10.1007/978-3-032-35428-0_18",
    "links": [
      [
        310,
        "对照",
        "定量说明 TCC 2025 的份额转换框架只换解码工具能带来多少通信收益。"
      ],
      [
        409,
        "改进",
        "把相关服务器数下界扩展到域特征整除模数时的份额转换。"
      ]
    ],
    "tags": [
      "多服务器"
    ],
    "main": true
  },
  {
    "id": 409,
    "n": "匹配向量的稀疏性下界",
    "title": "Fourier Sparsity of Delta Functions and Matching Vector PIRs",
    "y": 2026,
    "v": "ITCS",
    "g": "multi",
    "s": "只改解码多项式，通信量降不到多对数级",
    "how": "把解码多项式所需的项数，转成函数能否用很少的傅里叶分量表示的问题。由此判断收到几台服务器的应答才可能完成解码。",
    "cost": "固定服务器数量、沿用已知匹配向量族时，仅优化解码多项式无法把通信降至多对数。这一结论不覆盖其他 PIR 构造。",
    "url": "https://doi.org/10.4230/LIPIcs.ITCS.2026.68",
    "links": [
      [
        300,
        "对照",
        "前作同时利用匹配向量和导数。这篇论文固定匹配向量族，研究单独优化解码能节省多少通信。"
      ]
    ],
    "tags": [
      "多服务器"
    ],
    "main": true
  },
  {
    "id": 401,
    "n": "双高效 PIR 批处理",
    "title": "Towards Making Doubly-Efficient PIR Practical",
    "y": 2026,
    "v": "ASIACRYPT",
    "g": "theory",
    "s": "降低双高效 PIR 的服务器存储开销",
    "how": "改造单服务器双高效 PIR 的预处理和查询算法，把多条请求合成一批，共同分担读取预处理结果的成本。客户端无需保存数据库状态。",
    "cost": "N = 2²³ 时，服务器状态从前作的 733 TB 降至 171 GB。一次取 5,461 项需 112 秒，平均每项 21 ms，不能当成单次请求的延迟。",
    "url": "https://doi.org/10.1007/978-3-032-45153-8_11",
    "links": [
      [
        61,
        "对照",
        "以 EUROCRYPT 2025 的双高效构造为基线，比较服务器存储和批量查询开销。"
      ]
    ],
    "tags": [
      "服务器预处理",
      "批量查询",
      "双高效 PIR"
    ],
    "main": true
  },
  {
    "id": 604,
    "n": "多文件 MDS-TPIR",
    "title": "Refinement for Multi-File MDS-TPIR",
    "y": 2026,
    "v": "ISIT",
    "g": "multi",
    "s": "在纠删码存储上一次私密读取多个文件",
    "how": "重新检查细化式查询构造的隐私证明，补全其中条件，再扩展到一次读取多个文件。存储使用最大距离可分码，允许部分服务器串通。",
    "cost": "该构造要求服务器数 N 至少为编码维度 K 与串通上限 T 的乘积。非退化情形下，下载率超过 Zhang 和 Ge 的对比方案。",
    "url": "https://doi.org/10.1109/ISIT62367.2026.11654006",
    "links": [
      [
        116,
        "对照",
        "同在编码存储上处理串通风险，这里优化一次检索多个文件的下载率。"
      ]
    ],
    "tags": [
      "多服务器",
      "批量查询"
    ],
    "main": true
  },
  {
    "id": 75,
    "n": "小存储可验证 PIR",
    "title": "Verifiable PIR with Small Client Storage",
    "y": 2026,
    "v": "S&P",
    "g": "verify",
    "s": "可验证查询的常驻空间降到 KiB 级",
    "how": "服务器代算提示与密钥的乘积，客户端解密后检查线性关系。安全性基于标准格假设。这样客户端只需长期保留少量验证信息，查询时仍要用到临时内存。",
    "cost": "8 GiB 库上，客户端常驻存储仅 512 KiB，约为 VeriSimplePIR 的 1/2000。在线延迟相近，服务器吞吐约为 VeriSimplePIR 的 40%。",
    "url": "https://doi.org/10.1109/SP63933.2026.00024",
    "links": [
      [
        53,
        "改进",
        "改变 VeriSimplePIR 的验证方式，客户端无需常驻完整提示矩阵。"
      ],
      [
        38,
        "借鉴",
        "将 HintlessPIR 代算提示的思路带入可验证线性同态加密。"
      ]
    ],
    "tags": [
      "单服务器",
      "验证与纠错"
    ],
    "main": true
  },
  {
    "id": 606,
    "n": "弱隐私下载率上界",
    "title": "Converse Bounds for Sun-Jafar-type Weak PIR under Mutual Information Leakage",
    "y": 2026,
    "v": "ISIT",
    "g": "multi",
    "s": "固定泄露上限，还能再少下载吗？",
    "how": "研究 Sun–Jafar 型弱隐私协议在互信息泄露限制下的下载率，判断是否能通过改变掩护文件数量的概率分布继续提高效率。",
    "cost": "论文证明在副本互不串通时，前作给出的权衡在该协议族内最优。编码和串通场景的结论还要求参数满足额外限制。",
    "url": "https://doi.org/10.1109/ISIT62367.2026.11653713",
    "links": [
      [
        605,
        "对照",
        "针对前作给出的可达下载率，补充相应协议族的上界。"
      ]
    ],
    "tags": [],
    "main": true
  },
  {
    "id": 69,
    "n": "微幅双高效 SimplePIR",
    "title": "Barely Doubly-Efficient SimplePIR",
    "y": 2026,
    "v": "CRYPTO",
    "g": "theory",
    "s": "普通 LWE 也能把查询工作量降到次线性",
    "how": "在公共参考串（CRS）模型中，把数据库看成一个矩阵，预先算好部分矩阵乘法。查询时只需组合这些结果，不再要求带环结构的格假设。",
    "cost": "服务器在线工作量为 o(N/log N)，略低于线性。这个结论说明普通 LWE 足以构造双高效 PIR，实际能加速多少还缺少测量。",
    "url": "https://doi.org/10.1007/978-3-032-35428-0_16",
    "links": [
      [
        29,
        "借鉴",
        "把 SimplePIR 的矩阵乘法与 Williams 的预处理算法结合。"
      ],
      [
        202,
        "对照",
        "LMW 用环 LWE 获得多对数查询时间。这里放宽假设，但速度提升较小。"
      ]
    ],
    "tags": [
      "单服务器",
      "服务器预处理",
      "双高效 PIR"
    ],
    "main": true
  },
  {
    "id": 603,
    "n": "曲线编码 XSTPIR",
    "title": "New X-Secure T-Private Information Retrieval Schemes via Rational Curves and Hermitian Curves",
    "y": 2026,
    "v": "ISIT",
    "g": "multi",
    "s": "同时隐藏存储内容和所查位置",
    "how": "让至多 X 台服务器看不出数据、至多 T 台看不出查询位置。改变多项式的基底，使有理曲线和厄米曲线已有的点能承载更多有效信息。",
    "cost": "当域大小 q² ≥ 28² 且 X+T ≥ 4 时，允许选择服务器数量，在论文比较的方案中，这两族构造可达到最高的峰值下载率。",
    "url": "https://doi.org/10.1109/ISIT62367.2026.11654019",
    "links": [
      [
        116,
        "对照",
        "把关注点从错误和串通扩展到存储节点本身也不应知道数据。"
      ]
    ],
    "tags": [
      "多服务器"
    ],
    "main": true
  },
  {
    "id": 72,
    "n": "有限差分双服务器 PIR",
    "title": "Two-Server Private Information Retrieval in Sublinear Time and Quasilinear Space",
    "y": 2026,
    "v": "EUROCRYPT",
    "g": "multi",
    "s": "查询时用有限差分计算导数，节省预存空间",
    "how": "两台不串通的服务器把数据编码成多元多项式。查询时从邻近取值算出所需导数，保留信息论隐私，同时减少需要存储的导数表。",
    "cost": "空间接近线性。n > 10⁶ 比特时，每次探测约 12 × n^0.82 比特。11 GB 库、每条 1 B 的例子仍需 1 TB 编码，每次返回 4.4 MB。",
    "url": "https://doi.org/10.1007/978-3-032-25330-9_3",
    "links": [
      [
        112,
        "改进",
        "沿用 BIM 的多项式预处理，把需要存储的导数改成查询时计算。"
      ],
      [
        306,
        "改进",
        "把有限差分技术扩展到三台及以上服务器的预处理协议，进一步压缩空间。"
      ]
    ],
    "tags": [
      "多服务器",
      "服务器预处理"
    ],
    "main": true
  },
  {
    "id": 404,
    "n": "秘密密钥 PIR 与单向函数",
    "title": "Secret-Key PIR from One-Way Functions",
    "y": 2026,
    "v": "TCC",
    "g": "theory",
    "s": "用单向函数构造需要短密钥的 PIR",
    "how": "客户端先用短密钥处理数据库，之后凭密钥私查。研究利用输入编码彼此不相关的混淆电路，降低这一模型对密码学假设的要求。",
    "cost": "上行和下行都可做到约 √N，忽略对数因子，也可调整两者比例。需要客户端事先接触数据库，不适用于普通无密钥 PIR。",
    "url": "https://doi.org/10.1007/978-3-032-43630-6_21",
    "links": [
      [
        120,
        "对照",
        "把高噪声 LPN 假设降为单向函数，但不能沿用前作任意小多项式的通信界。"
      ]
    ],
    "tags": [],
    "main": true
  },
  {
    "id": 71,
    "n": "算术 PIR 的边界",
    "title": "On Arithmetic Private Information Retrieval: Why Code-Based PIR (Usually) Fails",
    "y": 2026,
    "v": "CRYPTO",
    "g": "theory",
    "s": "只靠黑盒域运算，单服务器无法节省下载量",
    "how": "把数据库看成一组域元素。如果算法只能调用黑盒域运算，标准单服务器 PIR 就无法比下载全库更省流量。作者还给出改用两台服务器或先用秘密密钥编码的可行构造。",
    "cost": "单服务器纯算术方案至少下载 n 个域元素，相当于全库。改用双服务器时，信息论安全构造能把通信降到 O(n¹ᐟ³)。",
    "url": "https://doi.org/10.1007/978-3-032-35428-0_17",
    "links": [
      [
        211,
        "对照",
        "早期单服务器编码方案落在这类算术下界的适用范围内。"
      ],
      [
        308,
        "对照",
        "对后续改造的编码方案，论文也指出黑盒域运算模型本身的限制。"
      ],
      [
        120,
        "借鉴",
        "说明随机线性码的秘密密钥方案可转写为算术 PIR。"
      ],
      [
        105,
        "借鉴",
        "把基于分布式点函数的双服务器 PIR 改写成域运算。"
      ]
    ],
    "tags": [
      "单服务器",
      "多服务器"
    ],
    "main": true
  },
  {
    "id": 120,
    "n": "随机线性码 PIR",
    "title": "Secret-Key PIR from Random Linear Codes",
    "y": 2026,
    "v": "STOC",
    "g": "theory",
    "s": "用随机线性码和短密钥编码数据库",
    "how": "客户端的短密钥参与数据库编码。作者用带噪奇偶学习问题构造协议，并研究加强假设后能把编码冗余和电路规模降到多小。",
    "cost": "对任意常数 ε > 0，通信 O(N^ε)。在额外猜想下编码长度为 (1+ε)N，服务器布尔电路大小约 (4+ε)N。",
    "url": "https://doi.org/10.1145/3798129.3800906",
    "links": [
      [
        115,
        "借鉴",
        "沿用数据库编码依赖秘密密钥的模型，探索另一种困难假设。"
      ]
    ],
    "tags": [
      "单服务器",
      "服务器预处理"
    ],
    "main": true
  },
  {
    "id": 402,
    "n": "黑盒预处理下界",
    "title": "Lower Bounds for PIR with Preprocessing from Blackbox Cryptography",
    "y": 2026,
    "v": "FOCS",
    "g": "theory",
    "s": "缓存越小，通信量或密码运算量就越大",
    "how": "研究把密码工具当黑盒调用的单服务器 PIR。即使把查询攒成一批，客户端保存的预处理信息越少，在线需要的通信或密码运算就越多。",
    "cost": "n 比特库、客户端存 s 比特、查询数达 Ω(s) 时，均摊在线通信或服务器密码操作至少一项达 Ω(n/s)。仅限论文的黑盒模型。",
    "url": "https://arxiv.org/abs/2607.06451",
    "links": [
      [
        60,
        "改进",
        "从双高效模式的黑盒限制拓展到可量化客户端存储的预处理与批量场景。"
      ],
      [
        43,
        "借鉴",
        "沿着公钥操作下界问题，考察允许提前处理数据库后还存在哪些限制。"
      ]
    ],
    "tags": [],
    "main": true
  },
  {
    "id": 87,
    "n": "ESCAPE",
    "title": "Efficient Single-Server Online-Offline PIR without Periodic Preprocessing",
    "y": 2027,
    "v": "S&P",
    "g": "prep",
    "s": "每次查询后补一条提示，免去周期性重建",
    "how": "新采样方法配合线性同态加密，隐藏提示与查询的关联。单台服务器即可持续更新用过的提示，初始化后不再因查询次数达到上限而重建全表。",
    "cost": "作者在 1–8 TiB 库、每条 8–16 KiB 的实验中报告端到端延迟低于 1 秒。仍需首次预处理，并在查询期间付出增量刷新开销。",
    "url": "https://thanghoang.github.io/publication/27_sp_escape/",
    "links": [
      [
        46,
        "对照",
        "Piano 需周期性补充整批提示，ESCAPE 改为逐次刷新，增加同态运算。"
      ],
      [
        35,
        "对照",
        "同样针对单服务器在线离线检索，重点改为摆脱周期性全表预处理。"
      ]
    ],
    "tags": [
      "单服务器",
      "客户端预处理"
    ],
    "main": false,
    "status": "2027 会议预告 · 已列入目录",
    "more": "https://www.computer.org/csdl/proceedings/sp/2027/2lvCTpA6joQ"
  },
  {
    "id": 130,
    "n": "Fuzzy PIR",
    "title": "Fuzzy Private Information Retrieval via Improved Function Secret Sharing",
    "y": 2027,
    "v": "S&P",
    "g": "batch",
    "s": "用函数秘密共享处理模糊匹配",
    "how": "将改进的函数秘密共享用于模糊检索。现有题录确认了检索目标和所用工具，尚未给出如何判断近似匹配的细节。",
    "cost": "暂按会议目录与作者题录收录。具体距离度量、服务器假设和效率数据待核实。",
    "url": "https://www.computer.org/csdl/proceedings/sp/2027/2lvCTpA6joQ",
    "links": [
      [
        105,
        "对照",
        "对照点函数的精确选择和模糊匹配两种检索目标。"
      ]
    ],
    "tags": [],
    "main": false,
    "status": "2027 会议预告 · 仅核实题录",
    "more": "https://nitrieu.github.io/publications/"
  },
  {
    "id": 129,
    "n": "Multi-level PIR",
    "title": "Achieving Tight Space-Time Tradeoff and Practical Performance in Preprocessing PIR with Multi-level Recursion",
    "y": 2027,
    "v": "S&P",
    "g": "prep",
    "s": "只在上一层失败时才启用下一层",
    "how": "把多组简单的随机集合分层组合。前几层允许与查询无关的失败，只有必要时才调用后面的层，让整体失败概率变得很低。",
    "cost": "期望在线工作量和客户端存储均为 O(√N)。与 Piano 和 S3PIR 相比，作者实测所需客户端空间约为原来的 1/20 到 1/9。",
    "url": "https://eprint.iacr.org/2026/1273",
    "links": [
      [
        74,
        "对照",
        "用多层随机集合实现紧致时空权衡，与备用查询路线作比较。"
      ],
      [
        46,
        "借鉴",
        "沿用随机集合提示的基本思路，进一步降低客户端空间。"
      ]
    ],
    "tags": [
      "单服务器",
      "客户端预处理"
    ],
    "main": false,
    "status": "2027 会议预告 · 已列入目录",
    "more": "https://www.computer.org/csdl/proceedings/sp/2027/2lvCTpA6joQ"
  },
  {
    "id": 128,
    "n": "精确范围证明 vPIR",
    "title": "Can Verifiable PIR Match the Online Efficiency of SimplePIR?",
    "y": 2027,
    "v": "S&P",
    "g": "verify",
    "s": "在线通信量与 SimplePIR 持平",
    "how": "用基于纠错码的承诺作为数据库摘要，精确证明数据落在所需范围内。因此可以沿用 SimplePIR 的参数，无需原先额外的 SIS 假设。",
    "cost": "作者报告在线通信与服务端计算和 SimplePIR 相同，客户端在线计算接近。前期生成和处理证明的成本要另算。",
    "url": "https://arxiv.org/abs/2611.22911",
    "links": [
      [
        53,
        "改进",
        "更换承诺和证明工具，减少验证导致的在线参数开销。"
      ],
      [
        29,
        "对照",
        "以无验证的 SimplePIR 作为在线成本基准。"
      ]
    ],
    "tags": [
      "单服务器",
      "验证与纠错"
    ],
    "main": false,
    "status": "2027 会议预告 · 已列入目录",
    "more": "https://www.computer.org/csdl/proceedings/sp/2027/2lvCTpA6joQ"
  }
];
