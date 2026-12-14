# PIR 论文目录

[项目首页](README.md)

共 166 条记录。点击论文题名查看来源。各项性能沿用原文的实验条件，请先核对数据库大小、硬件和安全模型。

- [单服务器与同态加密](#单服务器与同态加密)
- [预处理与更新](#预处理与更新)
- [理论构造与下界](#理论构造与下界)
- [多服务器与容错](#多服务器与容错)
- [关键词与批量](#关键词与批量)
- [验证与恶意安全](#验证与恶意安全)
- [应用与扩展](#应用与扩展)

## 单服务器与同态加密

| 会议与年份 | 论文 | 贡献 | 效率与限制 |
| --- | --- | --- | --- |
| ICS 2026 | **GPIR**<br>[GPIR: Enabling Practical Private Information Retrieval with GPUs](https://doi.org/10.1145/3797905.3807844) | 把同态检索分到多张显卡上并行计算 | 在论文的 GPU 基准中，相比 PIRonGPU 吞吐最多提高 297.2 倍。加速比取决于显卡、规模及实现，不能换算成 CPU 单核性能。 |
| S&amp;P 2026 | **InsPIRe**<br>[InsPIRe: Communication-Efficient PIR with Server-Side Preprocessing](https://doi.org/10.1109/SP63933.2026.00061) | 免下载提示，同时缩小密钥和请求 | 与 YPIR 相比，密钥大小约为原来的 1/5，在线查询通信量最多减少 50%，吞吐最高提升 25%。结果取决于数据库的布局。 |
| HPCA 2026 | **IVE**<br>[IVE: An Accelerator for Single-Server Private Information Retrieval Using Versatile Processing Elements](https://doi.org/10.1109/HPCA68181.2026.11408461) | 一次读入数据，供多个用户并行查询 | 作者在选定工作负载下报告，吞吐最高为此前同态 PIR 硬件方案的 1,275 倍。收益依赖专用硬件、大容量内存和多个客户端并发。 |
| CCS 2026 | **NTPIR**<br>[NTPIR: Efficient Silent-Preprocessing PIR using NTRU](https://eprint.iacr.org/2026/1910) | 先打包再转换密文，缩小服务器中间结果 | 1–8 GB 库上，服务器在线速度最高为 InsPIRe⁽²⁾ 的 1.81 倍。8 GB、高吞吐配置中达到 8,609 MB/s，比该基线快 38%。 |
| PETS 2026 | **Pirouette**<br>[Pirouette: Query Efficient Single-Server PIR](https://doi.org/10.56553/popets-2026-0045) | 查 2²⁵ 条记录，请求只用 36 B | 2²⁵ 条记录时请求仅 36 B，单核服务端计算用时约为 Respire 的 2 倍。36 B 指请求，不含响应。 |
| S&amp;P 2026 | **VIA**<br>[VIA: Communication-Efficient Single-Server Private Information Retrieval](https://doi.org/10.1109/SP63933.2026.00086) | 愿意先传密钥，就能再省在线通信量 | 32 GB 库上，VIA 在线约 690 KB、吞吐 3.11 GB/s。VIA-C 先传 14.8 MB，在线降至 2.1 KB，吞吐为 1.58 GB/s。 |
| USENIX Security 2026 | **ZipPIR**<br>[ZipPIR: High-throughput Single-server PIR without Client-side Storage](https://www.usenix.org/conference/usenixsecurity26/presentation/mahdavi) | 首轮上传公钥，后续由服务器维护提示 | 论文报告吞吐超过 2 GB/s。1 GB 库上服务器为每个客户端保存不到 200 KB 状态，客户端无需常驻数据库提示，仍需保留密钥。 |
| ePrint 2025<br>预印本 · 会议归属未核实 | **OnionPIRv2**<br>[OnionPIRv2: Efficient Single-Server PIR](https://eprint.iacr.org/2025/1142) | 优化 OnionPIR 的计算与打包 | 论文报告 3 KB 记录的回复约为原记录的 3.7 倍，测得的服务器计算吞吐最高约为 1,372 MB/s。 |
| CCS 2025 | **ShiftPIR**<br>[ShiftPIR: An Efficient PIR System with Gravity Shifting from Client to Server](https://doi.org/10.1145/3719027.3765153) | 客户端只发偏移量，服务器展开查询 | 客户端处理时间降至微秒级，部分配置下端到端延迟约为 YPIR 的 1/26。客户端要提前上传种子，收益取决于服务器硬件与记录大小。 |
| CRYPTO 2024 | **HintlessPIR**<br>[Hintless Single-Server Private Information Retrieval](https://doi.org/10.1007/978-3-031-68400-5_6) | 省掉 SimplePIR 的提示下载，继续高速扫描 | 8 GB 数据库上 HintlessPIR 吞吐约 6.37 GB/s。TensorPIR 把通信量从平方根级降到立方根级，但实际参数下计算可能更贵。 |
| CCS 2024 | **KsPIR**<br>[Faster FHE-Based Single-Server Private Information Retrieval](https://doi.org/10.1145/3658644.3690233) | 省去 Spiral 的密文展开步骤 | 相对 Spiral，有预处理的版本在线吞吐约为其 10.7 倍。无预处理版测的是总体吞吐，约为 Spiral 的 5.8 倍。 |
| CCS 2024 | **Respire**<br>[Respire: High-Rate PIR for Databases with Small Records](https://eprint.iacr.org/2024/1165) | 压缩小记录查询的请求和回复 | 从逾百万条 256 B 记录中取一条，在线通信 6.1 KB，约为 Spiral 的 1/5.9。论文测得的吞吐为 200–400 MB/s。 |
| USENIX Security 2024 | **YPIR**<br>[YPIR: High-Throughput Single-Server PIR with Silent Preprocessing](https://www.usenix.org/conference/usenixsecurity24/presentation/menon) | 服务器自行预处理，客户端免下载提示 | 在同一台机器上，从 32 GB 库中取 1 比特或 1 字节。YPIR 单核 12.1 GB/s，每次通信 2.5 MB。SimplePIR 单核 12.5 GB/s，每次通信 1.5 MB，但需预先下载 724 MB 提示。 |
| PETS 2023 | **FrodoPIR**<br>[FrodoPIR: Simple, Scalable, Single-Server Private Information Retrieval](https://petsymposium.org/popets/2023/popets-2023-0022.php) | 服务器只预处理一次，所有用户共享结果 | 约百万条、每条 1 KB 时，服务器用时不到 1 秒，回复小于记录的 3.6 倍。上传仍随记录数线性增长，在 2²⁰ 条时约 4 MB。 |
| USENIX Security 2023 | **SimplePIR / DoublePIR**<br>[One Server for the Price of Two: Simple and Fast Single-Server Private Information Retrieval](https://www.usenix.org/conference/usenixsecurity23/presentation/henzinger) | 用整数乘加把扫描速度提高到接近内存带宽 | 以 1 GB 数据库为例。SimplePIR 单核吞吐 10 GB/s，客户端预存 121 MB，每次通信 242 KB。DoublePIR 将预存量降至 16 MB，代价是每次通信增至 345 KB，单核吞吐降至 7.4 GB/s。 |
| S&amp;P 2022 | **Spiral**<br>[Spiral: Fast, High-Rate Single-Server PIR via FHE Composition](https://eprint.iacr.org/2022/368) | 按运算类型切换密文，同时缩小请求和回复 | 相比 OnionPIR，基础版在论文多组配置中查询大小至多为原来的 1/4.5、吞吐至少翻倍。百万级记录下，流式打包版达 1.9 GB/s，下载率 0.81。 |
| OSDI 2021 | **FastPIR / Addra**<br>[Addra: Metadata-private Voice Communication over Fully Untrusted Infrastructure](https://www.usenix.org/conference/osdi21/presentation/ahmad) | 无需展开整个查询就能读取语音信箱 | 80 台机器服务 3.2 万名用户，99% 的消息延迟不超过 726 毫秒。这是整个语音系统的端到端延迟，包含 PIR 以外的环节。 |
| USENIX Security 2021 | **MulPIR**<br>[Communication–Computation Trade-offs in PIR](https://www.usenix.org/conference/usenixsecurity21/presentation/ali) | 用同态乘法换取更少的密文传输 | 优化版 SealPIR 上传最多省 75%、下载最多省 80%。MulPIR 在大记录场景可进一步省通信，代价是服务端计算增加。 |
| CCS 2021 | **OnionPIR**<br>[OnionPIR: Response Efficient Single-Server PIR](https://doi.org/10.1145/3460120.3485381) | 限制递归查询的回复膨胀 | 查一条 30 KB 的记录，回复约 128 KB，是明文的 4.2 倍。随库大小不同，有状态版所需计算约为无状态版的 1/22 到 1/1.8。 |
| TCC 2019 | **GH19**<br>[Compressible FHE with Applications to PIR](https://eprint.iacr.org/2019/733) | 把多份同态计算结果压进更少的密文 | 给出码率 4/9 的 PIR 构造。底层加法同态加密的码率可以接近 1，这两个数字衡量的对象不同。 |
| S&amp;P 2018 | **SealPIR**<br>[PIR with Compressed Queries and Amortized Query Processing](https://doi.org/10.1109/SP.2018.00062) | 短请求发给服务器，选择向量就地展开 | 与 XPIR 相比，请求大小最小约为原来的 1/274，客户端构造请求的成本可降至约 1/16.4。服务器要负责展开，回复仍可能很大。 |
| PETS 2016 | **XPIR**<br>[XPIR: Private Information Retrieval for Everyone](https://doi.org/10.1515/popets-2016-0010) | 用格加密加速全库扫描 | 可以用更多递归层数换取更短的请求，但会增加中间密文和响应成本。服务器计算仍随库大小线性增长。 |
| FOCS 1997 | **KO97**<br>[Replication Is Not Needed: Single Database, Computationally-Private Information Retrieval](https://doi.org/10.1109/SFCS.1997.646125) | 单服务器也能省下下载全库的流量 | 对任意固定 ε &gt; 0，通信可做到 O(N^ε)。省掉了副本，但服务器仍需处理全库。 |

## 预处理与更新

| 会议与年份 | 论文 | 贡献 | 效率与限制 |
| --- | --- | --- | --- |
| S&amp;P 2027<br>2027 会议预告 · 已列入目录 | **ESCAPE**<br>[Efficient Single-Server Online-Offline PIR without Periodic Preprocessing](https://thanghoang.github.io/publication/27_sp_escape/) | 每次查询后补一条提示，免去周期性重建 | 作者在 1–8 TiB 库、每条 8–16 KiB 的实验中报告端到端延迟低于 1 秒。仍需首次预处理，并在查询期间付出增量刷新开销。 |
| S&amp;P 2027<br>2027 会议预告 · 已列入目录 | **Multi-level PIR**<br>[Achieving Tight Space-Time Tradeoff and Practical Performance in Preprocessing PIR with Multi-level Recursion](https://eprint.iacr.org/2026/1273) | 只在上一层失败时才启用下一层 | 期望在线工作量和客户端存储均为 O(√N)。与 Piano 和 S3PIR 相比，作者实测所需客户端空间约为原来的 1/20 到 1/9。 |
| ePrint 2026<br>预印本 · 会议归属未核实 | **iSimplePIR**<br>[Incremental Single-Server Private Information Retrieval](https://eprint.iacr.org/2026/030) | 只刷新发生变化的单元格 | 1 GB 库按列更新 1% 时，单条目版本所需的预处理计算量约为按行更新版的 1/224，通信量和费用各约为其 1/4.2。 |
| ASIACRYPT 2026 | **PRIMUS / PRIMUS++**<br>[PRIMUS: Preprocessing Private Information Retrieval for Lightweight Clients](https://doi.org/10.1007/978-3-032-45153-8_10) | 服务器代存大部分提示，客户端按需取回 | 128 GB 库上，PRIMUS++ 客户端存 20–30 MB，局域网查询约 34–42 ms。32 B 记录的在线通信低于 100 KB，服务器需代存私有状态。 |
| PETS 2025 | **Pirex**<br>[Client-Efficient Online-Offline Private Information Retrieval](https://petsymposium.org/popets/2025/popets-2025-0095.php) | 用两台服务器减少客户端下载和存储 | 1 TB 数据库中检索 4 KB 记录约 55 ms。十亿级 4 KB 记录的配置只需下载 16 KB。下载量未包含上传流量。 |
| EUROCRYPT 2025 | **Plinko**<br>[Plinko: Single-Server PIR with Efficient Updates via Invertible PRFs](https://eprint.iacr.org/2024/318) | 改一条记录，只更新涉及它的提示 | 客户端可用空间为 r 时，双方合计每次摊销查询时间约为 N/r。修改一条记录的最坏更新时间为多对数级，以上省略对数因子。 |
| AsiaCCS 2025 | **SS-FHE 可更新 PIR**<br>[Efficient Updatable Private Information Retrieval From Simulatable Homomorphic Ciphertexts](https://doi.org/10.1145/3708821.3733871) | 用可模拟的同态密文支持更新 | 作者介绍提到降低客户端负担，但未列出同一配置下的对比数据。 |
| EUROCRYPT 2025 | **弱编程隐私 PRF**<br>[Pseudorandom Functions with Weak Programming Privacy and Applications to Private Information Retrieval](https://eprint.iacr.org/2025/300) | 仅靠单向函数，把在线通信压至多对数级 | 双服务器总通信或单服务器在线通信为多对数级。单服务器离线带宽和客户端空间约为 N^(1/2+ε)，服务器空间 N^(1+ε)。 |
| EUROCRYPT 2025 | **提示迁移与时空权衡**<br>[Single-Server Client Preprocessing PIR with Tight Space-Time Trade-Off](https://eprint.iacr.org/2024/1845) | 提示用完后，把其中的记录迁到别处 | 若每条记录占 w 比特，每次查询平均读取 T 项，客户端需要 O((N/T)(log N+w)) 比特空间。当 w 至少为对数级时，空间与读取次数的乘积在常数因子内达到下界。 |
| EUROCRYPT 2024 | **GZS**<br>[Efficient Pre-processing PIR Without Public-Key Cryptography](https://eprint.iacr.org/2023/1574) | 只用对称密码，在线通信降到四次方根级 | 忽略对数因子，双服务器通信和单服务器在线通信均为 N 的四次方根级。单服务器摊销离线通信、计算和本地空间仍为平方根级。 |
| CCS 2024 | **MIR**<br>[Simple and Practical Amortized Sublinear Private Information Retrieval using Dummy Subsets](https://doi.org/10.1145/3658644.3690266) | 用伪装集合隐藏查询目标 | 论文早期版本使用 8 GB 库、32 B 记录。单服务器每次摊销通信 47 KB、耗时 4.5 ms，双服务器分别为 34 KB、2.7 ms。单服务器需离线读取全库。 |
| S&amp;P 2024 | **Piano**<br>[Piano: Extremely Simple, Single-Server PIR with Sublinear Server Computation](https://ieeexplore.ieee.org/document/10646686/) | 提前保存异或值，单服务器查询只读约 √N 项 | 在线通信 O(√N)，客户端空间和双方摊销计算量都约为平方根级。作者稿报告，100 GB 库、网络往返 60 ms 时，实测响应约 73 ms。提示需要周期性重建。 |
| USENIX Security 2024 | **SinglePass**<br>[Single Pass Client-Preprocessing Private Information Retrieval](https://www.usenix.org/conference/usenixsecurity24/presentation/lazzaretti) | 只扫一遍库就能生成提示 | 相对 Checklist 等方案，预处理快 45–100 倍，查询最高快 20 倍。更新预处理状态只需常数时间，仍要完成首次全库扫描。 |
| CCS 2024 | **ThorPIR**<br>[ThorPIR: Single Server PIR via Homomorphic Thorp Shuffles](https://eprint.iacr.org/2024/482) | 在一台服务器上洗牌，客户端免下载全库 | 离线通信随库大小次线性增长。作者估算较以往低带宽同态方案快约万倍，但端到端优势依赖大规模并行硬件。 |
| TCC 2023 | **LP23 · 可调集合**<br>[Near-Optimal Private Information Retrieval with Preprocessing](https://eprint.iacr.org/2022/830) | 改动短密钥就能增删集合元素 | 基于 LWE，服务端摊销计算量约 √n，摊销通信量为多对数级。论文分析了将预处理成本分摊到约 √n 次查询的情形。 |
| CRYPTO 2023 | **TreePIR · DDH**<br>[TreePIR: Sublinear-Time and Polylog-Bandwidth Private Information Retrieval from DDH](https://doi.org/10.1007/978-3-031-38545-2_10) | 先缩小到约 √n 个候选位置，再查一次 | 双服务器下摊销计算为次线性，通信为多对数级。实现可以换用其他内层 PIR，此时安全假设随内层方案改变。 |
| EUROCRYPT 2022 | **CHK22**<br>[Single-Server Private Information Retrieval with Sublinear Amortized Time](https://doi.org/10.1007/978-3-031-07085-3_1) | 单服务器的一次准备可供多次查询 | 全同态版本查询至少约 √n 次后，摊销计算、通信和客户端存储均约 √n（略去对数及安全参数因子）。生成提示本身仍需线性工作。 |
| USENIX Security 2022 | **Incremental PIR**<br>[Incremental Offline/Online PIR](https://www.usenix.org/conference/usenixsecurity22/presentation/ma) | 库有变化时，只更新受影响的提示 | 更新代价随改动数量而变。论文的 iCK 实验中，在百万条记录上做一万次混合改动，更新提示的计算成本约为从头预处理的 1/56。 |
| CRYPTO 2021 | **PPS · Shi 等**<br>[Puncturable Pseudorandom Sets and Private Information Retrieval with Near-Optimal Online Bandwidth and Time](https://doi.org/10.1007/978-3-030-84259-8_22) | 用短密钥描述删掉一项的随机集合 | 基于 LWE，一轮在线交互只需多对数级通信。在线计算量和客户端存储均约 √n，省略对数因子。 |
| EUROCRYPT 2020 | **CK20**<br>[Private Information Retrieval with Sublinear Online Time](https://eprint.iacr.org/2019/1075) | 预存异或值，在线查询只读部分记录 | 双服务器版每次在线工作量约 √n。把准备成本分摊到 q 次查询后，每次约 n/q + √n，省略对数因子。另有依赖计算安全的单服务器版。 |
| CCS 2018 | **PSIR**<br>[Private Stateful Information Retrieval](https://eprint.iacr.org/2018/1083) | 在客户端保留状态，缩小下次查询范围 | 对比当时的 PIR 实现，服务器 CPU 开销和在线通信量分别最低可降至原来的 1/10。具体节省幅度取决于所用配置，需要跨次保存状态。 |

## 理论构造与下界

| 会议与年份 | 论文 | 贡献 | 效率与限制 |
| --- | --- | --- | --- |
| ASIACRYPT 2026 | **双高效 PIR 批处理**<br>[Towards Making Doubly-Efficient PIR Practical](https://doi.org/10.1007/978-3-032-45153-8_11) | 降低双高效 PIR 的服务器存储开销 | N = 2²³ 时，服务器状态从前作的 733 TB 降至 171 GB。一次取 5,461 项需 112 秒，平均每项 21 ms，不能当成单次请求的延迟。 |
| CRYPTO 2026 | **微幅双高效 SimplePIR**<br>[Barely Doubly-Efficient SimplePIR](https://doi.org/10.1007/978-3-032-35428-0_16) | 普通 LWE 也能把查询工作量降到次线性 | 服务器在线工作量为 o(N/log N)，略低于线性。这个结论说明普通 LWE 足以构造双高效 PIR，实际能加速多少还缺少测量。 |
| TCC 2026 | **秘密密钥 PIR 与单向函数**<br>[Secret-Key PIR from One-Way Functions](https://doi.org/10.1007/978-3-032-43630-6_21) | 用单向函数构造需要短密钥的 PIR | 上行和下行都可做到约 √N，忽略对数因子，也可调整两者比例。需要客户端事先接触数据库，不适用于普通无密钥 PIR。 |
| CRYPTO 2026 | **算术 PIR 的边界**<br>[On Arithmetic Private Information Retrieval: Why Code-Based PIR (Usually) Fails](https://doi.org/10.1007/978-3-032-35428-0_17) | 只靠黑盒域运算，单服务器无法节省下载量 | 单服务器纯算术方案至少下载 n 个域元素，相当于全库。改用双服务器时，信息论安全构造能把通信降到 O(n¹ᐟ³)。 |
| STOC 2026 | **随机线性码 PIR**<br>[Secret-Key PIR from Random Linear Codes](https://doi.org/10.1145/3798129.3800906) | 用随机线性码和短密钥编码数据库 | 对任意常数 ε &gt; 0，通信 O(N^ε)。在额外猜想下编码长度为 (1+ε)N，服务器布尔电路大小约 (4+ε)N。 |
| FOCS 2026 | **黑盒预处理下界**<br>[Lower Bounds for PIR with Preprocessing from Blackbox Cryptography](https://arxiv.org/abs/2607.06451) | 缓存越小，通信量或密码运算量就越大 | n 比特库、客户端存 s 比特、查询数达 Ω(s) 时，均摊在线通信或服务器密码操作至少一项达 Ω(n/s)。仅限论文的黑盒模型。 |
| TCC 2025 | **低噪声 LPN**<br>[Slightly Sublinear Trapdoor Hash Functions and PIR from Low-Noise LPN](https://doi.org/10.1007/978-3-032-12287-2_10) | 基于低噪声 LPN，把通信降到次线性 | 对 L 比特数据库，通信量为 L / 2^(Θ((log L)^(1−β)))。这一结果优于直接下载全库，但通信量的增长速度仍接近线性。 |
| EUROCRYPT 2025 | **双高效 PIR 黑盒限制**<br>[Black Box Crypto is Useless for Doubly Efficient PIR](https://doi.org/10.1007/978-3-031-91095-1_3) | 只把密码工具当黑盒，能做到双高效吗？ | 论文排除了一类两轮协议，服务器在其中只按请求返回指定位置的数据。对更一般的方案，归约到单向函数仍不足以证明它们不存在。 |
| EUROCRYPT 2025 | **放宽代数同态加密**<br>[On Algebraic Homomorphic Encryption and Its Applications to Doubly-Efficient PIR](https://eprint.iacr.org/2024/1307) | 放宽对密文结构的要求，减少内存访问 | 在作者的双高效 PIR 实验中，较此前实现运行速度提升超过 4 倍，内存访问次数降到不足 1/8。仍要进行服务器预处理。 |
| CRYPTO 2024 | **ISW 空间与带宽下界**<br>[PIR with Client-Side Preprocessing: Information-Theoretic Constructions and Lower Bounds](https://doi.org/10.1007/978-3-031-68400-5_5) | 本地空间太小，连续查询就要多传数据 | 对 N 比特库，若本地状态少于 t/2 比特，信息论安全下连续 t 次查询总通信至少 N/2 比特。只统计在线流量会遗漏维护代价。 |
| ISIT 2024 | **VH · 已失效**<br>[Code-Based Single-Server Private Information Retrieval: Circumventing the Sub-Query Attack](https://arxiv.org/abs/2402.02871) | 修补一种泄露后，查询下标仍不安全 | 多文件查询的理论速率与原方案接近。CRYPTO 2026 的算术 PIR 研究随后指出该方案仍不安全，不能据此选择部署。 |
| EUROCRYPT 2024 | **公钥操作下界**<br>[Lower-Bounds on Public-Key Operations in PIR](https://doi.org/10.1007/978-3-031-58751-1_3) | 通信受限时，公钥运算至少要做几次？ | 对 N 比特库，若交互轮数为 o(N)、服务端通信不超过 cN（常数 c＜1），则通用群操作不能降至 o(N)。 |
| FC 2024 | **双高效 PIR 原型**<br>[Towards Practical Doubly-Efficient Private Information Retrieval](https://eprint.iacr.org/2023/1510) | 把 LMW 构造写成可运行的 Rust 原型 | 约 2¹³ 条的小库可在普通硬件上以分钟计完成，批量可在一次请求中编码多至 2¹⁶ 个索引。更大的数据库仍受服务器空间限制。 |
| STOC 2023 | **LMW · DEPIR**<br>[Doubly Efficient Private Information Retrieval and Fully Homomorphic RAM Computation from Ring LWE](https://eprint.iacr.org/2022/1703) | 一次编码，后续查询只需多对数级计算 | 对任意固定 ε &gt; 0，预处理时间和空间为 O(n^(1+ε))，单次通信量和计算量均为多对数级，更新时间为 O(n^ε)。 |
| EUROCRYPT 2023 | **Yeo · 批量下界**<br>[Lower Bounds for (Batch) PIR with Private Preprocessing](https://doi.org/10.1007/978-3-031-30545-0_18) | 一次查 k 项，提示至少要存多少？ | 对常数台服务器，若 r ≥ k，则 t·r = Ω(nk)。若 r &lt; k，则 t = Ω(n)。结论允许小概率出错，不直接覆盖任意编码存储。 |
| EUROCRYPT 2023 | **ZLTS23**<br>[Optimal Single-Server Private Information Retrieval](https://eprint.iacr.org/2022/609) | 单服务器摊销通信量降到多对数级 | 基于 LWE，每次查询只需一轮交互，摊销通信量为多对数级。双方摊销计算量和客户端存储均约为 √n，忽略对数和安全参数因子。 |
| SODA 2022 | **PY22 · 服务端下界**<br>[Limits of Preprocessing for Single-Server PIR](https://doi.org/10.1137/1.9781611977073.99) | 服务端多存多少才能少读原库？ | 在论文的安全和误差条件下，r 至少为对数级时，t·r = Ω(n log n)。若 r 仅为 O(log n)，仍须读 Ω(n) 项。 |
| TCC 2021<br>邻近研究 | **摊销 Rate-1 OT**<br>[Amortizing Rate-1 OT and Applications to PIR and PSI](https://iacr.org/archive/tcc2021/130420212/130420212.pdf) | 多次不经意传输共用一次准备 | 基于双线性配对假设，初次客户端发送 O(λ log n) 个群元素，后续每次 O(log n) 个。λ 是安全参数，群元素数不能直接当成字节数。 |
| ISIT 2020 | **HHW · 已失效**<br>[Computational Code-Based Single-Server Private Information Retrieval](https://arxiv.org/abs/2001.07049) | 随机线性码方案后来被证明会泄露下标 | 服务端主要做有限域乘加，下载率受码参数影响。后续研究（ePrint 2020/376）证明隐私可在多项式时间内被破坏，仅作历史案例。 |
| TCC 2020 | **结构化数据库捷径**<br>[On Computational Shortcuts for Information-Theoretic PIR](https://doi.org/10.1007/978-3-030-64375-1_18) | 能用决策树表示的数据，查询能更快吗？ | 部分场景下，计算量接近查询长度与函数描述长度之和，省略对数因子。论文也给出了条件性下界，说明这种节省为何难以推广到一般析取范式和匹配向量方案。 |
| TCC 2019<br>邻近研究 | **置换谜题**<br>[Permuted Puzzles and Cryptographic Hardness](https://eprint.iacr.org/2019/1256) | 秘密置换能否让两组数据难以区分？ | 作者找到了若干可用标准假设证明安全的实例。早期双高效 PIR 使用的具体假设仍要逐一分析。 |
| TCC 2017 | **BIPW**<br>[Can We Access a Database Both Locally and Privately?](https://eprint.iacr.org/2017/567) | 数据库公开编码后，能否只读少数位置？ | 目标是让通信量和查询工作量都低于线性。安全性依赖专门的置换困难假设，在标准假设下能否成立仍是另一问题。 |
| TCC 2017 | **CHR**<br>[Towards Doubly Efficient Private Information Retrieval](https://eprint.iacr.org/2017/568) | 密钥公开后还能否快速查询？ | 有界查询可用单向函数，服务端空间随库和允许查询次数线性增长。不限次版本使用额外困难假设。 |
| CRYPTO 2000 | **BIM**<br>[Reducing the Servers’ Computation in Private Information Retrieval: PIR with Preprocessing](https://www.cs.bgu.ac.il/~beimel/Papers/BIM.pdf) | 多存多少辅助数据，查询时才能少读？ | 在标准模型下，各服务器的总工作量至少与库大小成正比。预存额外编码后，查询工作量可以降到次线性。 |

## 多服务器与容错

| 会议与年份 | 论文 | 贡献 | 效率与限制 |
| --- | --- | --- | --- |
| SOSP 2026 | **Cohort**<br>[Cohort: Decentralized PIR](https://doi.org/10.1145/3830418.3843910) | 部分节点作恶时仍能取回数据，还能公开举证 | 最多 25% 的服务器返回恶意响应时仍可恢复正确记录。原型从 2 GB 库取 16 KB 数据耗时低于 170 ms。 |
| S&amp;P 2026 | **ZELDA**<br>[ZELDA: Efficient Multi-Server Preprocessing PIR with Unconditional Security](https://doi.org/10.1109/SP63933.2026.00021) | 多台服务器分担查询，无需计算困难假设 | 在 128 GB 库、1 KB 记录、1 Gbps 网络、往返 10 ms 时，ZELDA 响应约 35 ms，QuarterPIR 约 55 ms。ZELDA 每次查询后要做更多离线维护。 |
| ISIT 2026 | **不切分文件的图 PIR**<br>[Private Information Retrieval for Graph-based Replication with Minimal Subpacketization](https://doi.org/10.1109/ISIT62367.2026.11654176) | 文件无需切分也能在图上私密查询 | 切分数为 1。星形图上优于此前低切分构造，一般构造用于完全图时下载率低于已有专用方案。 |
| ISIT 2026 | **任意串通下的消息长度**<br>[On the Optimal Message Size in PIR Under Arbitrary Collusion Patterns](https://arxiv.org/abs/2601.18440) | 达到最高下载率需要多长的消息？ | 对达到容量的均匀可分解协议给出消息长度下界。在两类环形连续串通模式下，另有构造恰好达到该界。 |
| CRYPTO 2026 | **份额转换的局限**<br>[Private Information Retrieval: Share Conversions vs Decoding Polynomials](https://doi.org/10.1007/978-3-032-35428-0_18) | 改用份额转换，最少还要几台服务器？ | 模数由 r 个不同素数相乘时，相应转换至少需 r+1 方。对文中讨论的 Alon 等人协议，仅靠这种替换最多省常数倍通信。 |
| ITCS 2026 | **匹配向量的稀疏性下界**<br>[Fourier Sparsity of Delta Functions and Matching Vector PIRs](https://doi.org/10.4230/LIPIcs.ITCS.2026.68) | 只改解码多项式，通信量降不到多对数级 | 固定服务器数量、沿用已知匹配向量族时，仅优化解码多项式无法把通信降至多对数。这一结论不覆盖其他 PIR 构造。 |
| ISIT 2026 | **多文件 MDS-TPIR**<br>[Refinement for Multi-File MDS-TPIR](https://doi.org/10.1109/ISIT62367.2026.11654006) | 在纠删码存储上一次私密读取多个文件 | 该构造要求服务器数 N 至少为编码维度 K 与串通上限 T 的乘积。非退化情形下，下载率超过 Zhang 和 Ge 的对比方案。 |
| ISIT 2026 | **弱隐私下载率上界**<br>[Converse Bounds for Sun-Jafar-type Weak PIR under Mutual Information Leakage](https://doi.org/10.1109/ISIT62367.2026.11653713) | 固定泄露上限，还能再少下载吗？ | 论文证明在副本互不串通时，前作给出的权衡在该协议族内最优。编码和串通场景的结论还要求参数满足额外限制。 |
| ISIT 2026 | **曲线编码 XSTPIR**<br>[New X-Secure T-Private Information Retrieval Schemes via Rational Curves and Hermitian Curves](https://doi.org/10.1109/ISIT62367.2026.11654019) | 同时隐藏存储内容和所查位置 | 当域大小 q² ≥ 28² 且 X+T ≥ 4 时，允许选择服务器数量，在论文比较的方案中，这两族构造可达到最高的峰值下载率。 |
| EUROCRYPT 2026 | **有限差分双服务器 PIR**<br>[Two-Server Private Information Retrieval in Sublinear Time and Quasilinear Space](https://doi.org/10.1007/978-3-032-25330-9_3) | 查询时用有限差分计算导数，节省预存空间 | 空间接近线性。n &gt; 10⁶ 比特时，每次探测约 12 × n^0.82 比特。11 GB 库、每条 1 B 的例子仍需 1 TB 编码，每次返回 4.4 MB。 |
| STOC 2025 | **GKS · 匹配向量与导数**<br>[Improved PIR Schemes using Matching Vectors and Derivatives](https://arxiv.org/abs/2411.11611) | 三服务器检索进一步压低通信上界 | 三服务器下，通信量写成 2 的幂后，指数从 √(log N) 级降至 (log N)^(1/3) 级，略去对数修正。该结论衡量渐近通信。 |
| TCC 2025 | **份额转换统一构造**<br>[Simplified PIR and CDS Protocols and Improved Linear Secret-Sharing Schemes](https://eprint.iacr.org/2024/1599) | 用份额转换简化多服务器协议的证明 | 保持已有 PIR 通信复杂度，主要贡献是简化证明。若能构造更短的宽松匹配向量，有望进一步缩短双服务器通信。 |
| ISIT 2025 | **公开信道 PIR**<br>[PIR Over Wireless Channels: Achieving Privacy with Public Responses](https://doi.org/10.1109/ISIT63088.2025.11195312) | 无线回复能被其他服务器听到，查询仍可保密 | 在某些服务器接收信道强于用户信道的条件下，仍能实现正的私有检索速率。结果依赖论文的无线信道模型。 |
| ASIACRYPT 2025 | **列表译码容错 PIR**<br>[List-Decodable Byzantine Robust PIR: Lower Communication Complexity, Higher Byzantine Tolerance, Smaller List Size](https://arxiv.org/abs/2506.17625) | 即使多数服务器答错，候选表也能包含真值 | 在允许多数响应服务器恶意的参数下，通信为 o(√N)。用户拿到的是候选集合，若要确定唯一答案，还需额外判据。 |
| TCC 2025 | **可扩展多服务器 PIR**<br>[Scalable Multi-server Private Information Retrieval](https://eprint.iacr.org/2024/765) | 服务器数量增长多慢，还能做到双高效？ | 前两类只要求服务器数量随 N 增大且没有固定上限，就能达到双高效。此前的信息论方案要求服务器数量增长得比 log N 更快。各方案的存储开销不同。 |
| TCC 2025 | **多服务器双高效 PIR**<br>[Multi-Server Doubly Efficient PIR in the Classical Model and Beyond](https://eprint.iacr.org/2024/829) | 允许服务器互相通信，在线开销还能降多少？ | 服务器之间不通信时，预处理开销为 N^(1+o(1))，查询为 N^o(1)。允许通信和共享全局状态后，超过三台服务器即可把在线通信量和时间降至 O(log³N)。 |
| ISIT 2025 | **多重图复制**<br>[Private Information Retrieval on Multigraph-Based Replicated Storage](https://doi.org/10.1109/ISIT63088.2025.11195342) | 同一对节点存多份文件时的最优下载率 | 对多重路径图且顶点数为偶数的情形，论文给出的上下界相等，确定了这一类存储布局的最优下载率。 |
| ISIT 2025 | **弱隐私检索构造**<br>[Sun-Jafar-Type Schemes for Weak Private Information Retrieval](https://doi.org/10.1109/ISIT63088.2025.11195228) | 多查几份无关文件，能多保护多少隐私？ | 按互信息和最大泄露两种度量给出可达到的下载率。放宽隐私能减少下载，两种指标与差分隐私的 ε 不能直接换算。 |
| ISIT 2025 | **拜占庭对称 PIR 容量**<br>[The Asymptotic Capacity of Byzantine Symmetric Private Information Retrieval and its Consequences](https://doi.org/10.1109/ISIT63088.2025.11195356) | 抵抗恶意服务器串通，同时保护未查询的记录 | 当消息数趋于无穷时，论文给出下载率上界，并构造达到上界的协议。该容量取决于论文采用的恶意服务器定义。 |
| ISIT 2025 | **泄露指数优化**<br>[Optimizing Leaky Private Information Retrieval Codes to Achieve O(log K) Leakage Ratio Exponent](https://arxiv.org/abs/2501.12310) | 固定下载量时，泄露指数只随消息数对数增长 | 固定下载成本时，泄露指数从此前方案随消息数 K 线性增长降到 O(log K)。该方案仍允许隐私泄露。 |
| ISIT 2025 | **线性规划构造 PIR**<br>[A Linear Programming Approach to Private Information Retrieval](https://arxiv.org/abs/2501.12286) | 用线性规划设计只需加法的 PIR | 不需要乘法，二元域也适用。优化目标限于这类只做加法的协议，部分参数下的下载效率超过已有构造。 |
| ITC 2025 | **随机索引的通信界**<br>[Information-Theoretic Random-Index PIR](https://doi.org/10.4230/LIPIcs.ITC.2025.5) | 私下随机抽一条，通信量可降至次线性 | 先前 SimpleMSRPIR 约传 N/2 比特。新方案达到次线性通信，并证明一轮双服务器至少需要 Ω(√N) 通信。 |
| S&amp;P 2024 | **More is Merrier**<br>[More is Merrier: Relax the Non-Collusion Assumption in Multi-Server PIR](https://doi.org/10.1109/SP54263.2024.00095) | 用经济激励降低服务器串通风险 | 常规查询与回答各增加一条签名承诺。还需部署公告板并处理争议，保护效果依赖参与者数量、收益模型和追责期限。 |
| ITC 2024 | **信息论洗牌 PIR**<br>[Information-Theoretic Single-Server PIR in the Shuffle Model](https://doi.org/10.4230/LIPIcs.ITC.2024.6) | 匿名混洗大量请求，单用户成本低于线性 | 同时有多项式数量的客户端时，每个客户端通信和计算可做到 O(N^γ)，γ 为任意正常数。隐私误差为逆多项式级。 |
| TCC 2024 | **无条件安全客户端预处理**<br>[Information-Theoretic Multi-Server Private Information Retrieval with Client Preprocessing](https://eprint.iacr.org/2024/780) | 拆分随机集合，不再依赖伪随机函数 | 2t 台服务器、t≥2，忽略对数因子，在线计算和通信为 √N 级，客户端存储约 N^(1/2+1/(2t))。需限制串通。 |
| CCS 2024 | **洗牌模型下的 PIR**<br>[Computationally Secure Aggregation and Private Information Retrieval in the Shuffle Model](https://eprint.iacr.org/2024/870) | 打乱多个用户的请求，共用一份数据库 | 在论文的 MDSD 假设与洗牌模型下，在线吞吐约为 SimplePIR 的 5–7 倍。需可信的匿名混合条件，不能直接套用到普通单服务器。 |
| S&amp;P 2024 | **纠删码容错 PIR**<br>[Communication-Efficient, Fault Tolerant PIR over Erasure Coded Storage](https://doi.org/10.1109/SP54263.2024.00168) | 服务器宕机或答错也能检索 | 4 GB 库、可容忍两台恶意服务器的实验中，与既有容错协议相比，最佳结果分别为总通信量降至约 1/39.2、延迟降至约 1/9.1。 |
| ISIT 2023 | **Berman 码 t-PIR**<br>[t-PIR Schemes with Flexible Parameters via Star Products of Berman Codes](https://arxiv.org/abs/2305.04606) | 灵活选择存储冗余和抗串通门限 | 论文给出不同配置的码率，可以根据服务器数量、存储率、下载率和串通上限 t 选参数。这几项指标未必能同时取到最优值。 |
| ISIT 2023 | **含噪侧信息 PIR**<br>[Private Information Retrieval When Private Noisy Side Information is Available](https://doi.org/10.1109/ISIT54713.2023.10206733) | 本地副本有噪声，还能省多少下载量？ | 对 N 台完整副本、最多 T 台串通的情形，给出离散无记忆噪声模型下的最优下载率。结果受已有副本质量影响。 |
| USENIX Security 2022 | **CIP-PIR**<br>[GPU-accelerated PIR with Client-Independent Preprocessing for Large-Scale Applications](https://www.usenix.org/conference/usenixsecurity22/presentation/gunther) | 服务器预先算一部分异或，余下交给 GPU | 双服务器测试中，GPU 版比作者的 CPU 版最多快 2.1 倍，查 25 GB 库用时不到 1 秒。仍依赖服务器串通数低于门限。 |
| AsiaCCS 2022 | **ZWW 容错检索**<br>[Byzantine-Robust Private Information Retrieval with Low Communication and Efficient Decoding](https://doi.org/10.1145/3488932.3497773) | 有服务器答错时，如何少传数据又能解码？ | 目前只核实了会议题录和后续论文的引用。具体通信量和解码复杂度待核实。 |
| ITC 2022 | **信息论 DPF**<br>[Information-Theoretic Distributed Point Functions](https://doi.org/10.4230/LIPIcs.ITC.2022.17) | 不依赖计算困难假设的分布式点函数 | 三台服务器能提供统计隐私，四台可提供完美隐私。密钥长度为 n^o(1)，服务器仍可能需要扫描全库。 |
| ITC 2022 | **全检错与有限纠错**<br>[Multi-Server PIR with Full Error Detection and Limited Error Correction](https://doi.org/10.4230/LIPIcs.ITC.2022.1) | 只剩一台诚实服务器，还能发现错误吗？ | 若通信为次线性，不可能保证百分之百检错。允许极小漏检概率后，单台隐私版本的通信可达 n^o(1)，还可纠正接近一半的错误。 |
| TCC 2022 | **多服务器纠错界**<br>[On the Optimal Communication Complexity of Error-Correcting Multi-Server PIR](https://eprint.iacr.org/2022/1206) | 容忍 b 台服务器答错，要多传多少数据？ | 固定服务器数，随数据库增大，完美纠错的最优通信量与 ℓ−2b 台服务器上的普通 PIR 同阶。允许统计误差时只需达到 ℓ−b 台的通信量级。 |
| ISIT 2022 | **缓存辅助 MuPIR**<br>[Fundamental Limits of Cache-aided Multiuser PIR: The Two-message Two-user Case](https://doi.org/10.1109/ISIT50566.2022.9834425) | 两人各取一条，缓存能省多少下载？ | 对任意 N 台服务器，论文给出缓存大小与最低下载量的关系。例如 N=2 时，每人缓存相当于一条消息的 2/3，总广播量只相当于 1 条消息。 |
| CCS Poster 2021<br>会议海报 | **Hybrid PIR**<br>[Revisiting Hybrid Private Information Retrieval](https://doi.org/10.1145/3460120.3485346) | 用单服务器 PIR 压缩多服务器回复 | 这是一篇会议海报。作者报告在 8 GiB 库上比早期混合实现快约 4.36 倍，在 1 GiB 库上比 SealPIR 快约 11.16 倍。 |
| NDSS 2020 | **HPIR**<br>[Heterogeneous Private Information Retrieval](https://www.ndss-symposium.org/ndss-paper/heterogeneous-private-information-retrieval/) | 按两台服务器的算力分配负载 | 在 0.2 GB 库中取 456 KB 文件，按 4∶1 分配负载时，两台服务器分别计算 1.1 秒和 0.3 秒。低算力服务器的负担减轻，总流量可能增加。 |
| PETS 2019 | **Hafiz–Henry**<br>[A Bit More Than a Bit Is More Than a Bit Better: Faster (essentially) optimal-rate many-server PIR](https://petsymposium.org/popets/2019/popets-2019-0061.php) | 稍增下载量，换取更短请求或更少计算 | 下载率仍接近 1，前提是任意两台服务器都不串通。能节省多少计算和上传量，取决于记录长度和服务器数量。 |
| ASIACRYPT 2019 | **Kurosawa**<br>[How to Correct Errors in Multi-Server PIR](https://eprint.iacr.org/2019/531) | 加快错误回复的纠正过程 | 若共有 ℓ 台服务器，解码时间降到 O(ℓ³)。这是纠错环节的成本，未包含服务器扫描数据库所需时间。 |
| ISIT 2019 | **Leaky PIR**<br>[On the Capacity of Leaky Private Information Retrieval](https://uweb.engr.arizona.edu/~tandonr/conference-papers/ISIT-2019-PIR.pdf) | 放宽查询隐私能省多少下载量？ | 给出下载成本的界和可实现协议。ε 越大允许的泄露越多，相应结果不宜与完全隐私设置直接比较。 |
| ISIT 2019 | **多轮拜占庭 PIR**<br>[The Capacity of Multi-round Private Information Retrieval from Byzantine Databases](https://arxiv.org/abs/1901.06907) | 增加查询轮次，定位答错的服务器 | 当坏副本少于好副本时，多轮容量达到相应鲁棒 PIR 的容量。节省的是渐近下载量，代价是额外交互轮次。 |
| ISIT 2018 | **编码库容错**<br>[Robust Private Information Retrieval from Coded Systems with Byzantine and Colluding Servers](https://arxiv.org/abs/1802.03731) | 既防服务器串通，也容忍错误和掉线 | 在论文给出的节点数条件中，每容忍一台服务器答错需多计两台，每容忍一台掉线需多计一台。允许 b 台答错、r 台掉线，对应 2b+r 台冗余。隐私另受串通上限约束。 |
| CCS 2016 | **FSS / DPF**<br>[Function Secret Sharing: Improvements and Extensions](https://doi.org/10.1145/2976749.2978429) | 用两把短密钥指定一条记录 | 与作者此前基于伪随机生成器的两方 DPF 相比，密钥长度约为原来的 1/4。用于双服务器 PIR 时，两台服务器需互不串通。 |
| STOC 2015 | **Dvir–Gopi**<br>[2-Server PIR with Sub-polynomial Communication](https://arxiv.org/abs/1407.6692) | 双服务器通信量降到次多项式级 | 两台服务器只要不串通，就能提供信息论隐私。通信量 N^o(1) 描述的是库增大时的增长速度，实际延迟还取决于计算成本。 |
| FOCS 1995 | **CGKS**<br>[Private Information Retrieval](https://www.wisdom.weizmann.ac.il/~oded/p_pir.html) | 把一个查询拆给多台服务器 | N 比特数据库的经典双服务器方案通信量为 O(N¹ᐟ³)。如果只用一台服务器并要求信息论隐私，标准模型下至少要传 N 比特。 |

## 关键词与批量

| 会议与年份 | 论文 | 贡献 | 效率与限制 |
| --- | --- | --- | --- |
| S&amp;P 2027<br>2027 会议预告 · 仅核实题录 | **Fuzzy PIR**<br>[Fuzzy Private Information Retrieval via Improved Function Secret Sharing](https://www.computer.org/csdl/proceedings/sp/2027/2lvCTpA6joQ) | 用函数秘密共享处理模糊匹配 | 暂按会议目录与作者题录收录。具体距离度量、服务器假设和效率数据待核实。 |
| NDSS 2026 | **BKPIR**<br>[BKPIR: Keyword PIR for Private Boolean Retrieval](https://www.ndss-symposium.org/ndss-paper/bkpir-keyword-pir-for-private-boolean-retrieval/) | 一次查询支持多个关键词的与、或、非 | 设 m 为不同值总数，相比展开重复键值对的做法，底层 MMKPIR 的响应最多缩至 1/m。布尔组合还需要额外的密文运算。 |
| HPCA 2026 | **Conflux**<br>[Conflux: A High-Performance Keyword Private Retrieval System for Dynamic Datasets](https://doi.org/10.1109/HPCA68181.2026.11408617) | 按关键词私密查询时，数据库仍可增删记录 | 支持在线插入、删除和更新。在论文的异构硬件与测试负载下，查询处理速度最高达到对比方法的 2.64 倍。 |
| USENIX Security 2026 | **SPIRIT**<br>[SPIRIT: Batch Hintless Single-Server PIR via Stateful Ciphertext Conversion](https://www.usenix.org/conference/usenixsecurity26/presentation/zhang-zhou) | 整批查询只做一次密钥展开 | 在 512 MB 库中一次取 256 条记录，每条 256 B。基础版服务器用时 2.8 秒，在线通信 12.4 MB。压缩回复后通信降至 4.5 MB，耗时升至 8.4 秒。 |
| USENIX Security 2025 | **Distributional PIR**<br>[Distributional Private Information Retrieval](https://www.usenix.org/conference/usenixsecurity25/presentation/lehmkuhl) | 优先取回热门记录，允许少量漏取 | 在两组真实分布上，计算成本约为基线的 1/77 到 1/5。推文实验中每批 24 条平均取回 19 条，要求每条都能取到的场景不适用。 |
| USENIX Security 2025 | **KPIR · 键到索引**<br>[Practical Keyword Private Information Retrieval from Key-to-Index Mappings](https://www.usenix.org/conference/usenixsecurity25/presentation/hao) | 先把关键词映射到下标，再私密取值 | 不同库大小和记录长度下，在线通信量约为 ChalametPIR 的 1/178 到 1/15，运行速度为其 1.1–2.4 倍。映射存储与初始化成本另计。 |
| CCS 2024 | **ChalametPIR**<br>[Call Me By My Name: Simple, Practical Private Information Retrieval for Keyword Queries](https://eprint.iacr.org/2024/092) | 按关键词查值，只发一次下标查询 | 以 FrodoPIR 为底层协议，查询约 100 万个值、每个值 256 B 的数据库，服务器在线耗时约 100 ms，回复约 4 kB。仍需执行 FrodoPIR 的预处理。 |
| S&amp;P 2024 | **PIRANA**<br>[PIRANA: Faster Multi-query PIR via Constant-weight Codes](https://eprint.iacr.org/2022/1401) | 用一份密文并行比较多个恒重码 | 在作者选取的参数下，单查相对原始恒重码 PIR 最高加速 188.6 倍，多查相对向量化批量 PIR 最高加速 14.4 倍。 |
| USENIX Security 2024 | **批量密文压缩**<br>[Batch PIR and Labeled PSI with Oblivious Ciphertext Compression](https://www.usenix.org/conference/usenixsecurity24/presentation/bienstock) | 不暴露哪些回复为空，仍能压缩下载量 | 压缩长度仅比理论最小值多约 5%。用于单、双服务器批量 PIR，通信最多节约 30%。需要客户端掌握空位或相关结构。 |
| USENIX Security 2023 | **SparsePIR**<br>[Don’t be Dense: Efficient Keyword PIR for Sparse Databases](https://www.usenix.org/conference/usenixsecurity23/presentation/patel) | 稀疏键值表查询只需返回一份密文 | 与布谷鸟哈希关键词方案相比，回复从两份密文降到一份。基于 Spiral、2²⁰ 条 256 B 记录的实验中，回复从 42 KB 降至 21 KB。 |
| S&amp;P 2023 | **Vectorized BatchPIR**<br>[Vectorized Batch Private Information Retrieval](https://eprint.iacr.org/2022/1262) | 把多个查询装进同一个密文 | 论文在约百万条、每条 256 B 的数据库中一次取 256 条，总通信量为各对比方案的约 1/7.5 到 1/98.5。收益取决于批量和记录大小。 |
| USENIX Security 2022 | **Batched DP-PIR**<br>[Batched Differentially Private Information Retrieval](https://www.usenix.org/conference/usenixsecurity22/presentation/albab) | 混合多人的请求，用差分隐私换取吞吐 | 在论文的批量及预处理条件下，相对库大小的摊销通信和计算为常数。测试批量达数亿次，不能把这项结果当成单次完全隐私查询的开销。 |
| USENIX Security 2022 | **Constant-weight PIR**<br>[Constant-weight PIR: Single-round Keyword PIR via Constant-weight Equality Operators](https://www.usenix.org/conference/usenixsecurity22/presentation/mahdavi) | 关键词编码中 1 的数量决定乘法深度 | 乘法深度由 1 的个数决定，不随原关键词位数直接增长。相等判断这一步最高加速 10 倍，整个查询还包括读出记录等步骤。 |
| PVLDB 2022 | **Pantheon**<br>[Pantheon: Private Retrieval from Public Key-Value Store](https://doi.org/10.14778/3574245.3574251) | 多核并行，按键查值只需一轮交互 | 用 48 个虚拟 CPU 查询 64K 条记录的数据库，服务器耗时约 1.15 秒，比论文采用的恒重码关键词 PIR 基线快约 93 倍。年份按 PVLDB 16(4) 卷期。 |

## 验证与恶意安全

| 会议与年份 | 论文 | 贡献 | 效率与限制 |
| --- | --- | --- | --- |
| S&amp;P 2027<br>2027 会议预告 · 已列入目录 | **精确范围证明 vPIR**<br>[Can Verifiable PIR Match the Online Efficiency of SimplePIR?](https://arxiv.org/abs/2611.22911) | 在线通信量与 SimplePIR 持平 | 作者报告在线通信与服务端计算和 SimplePIR 相同，客户端在线计算接近。前期生成和处理证明的成本要另算。 |
| S&amp;P 2026 | **BALANCED-PIR**<br>[Single-Server Stateful PIR with Verifiability and Balanced Efficiency](https://doi.org/10.1109/SP63933.2026.00019) | 提示不足时，秘密切换到备用查询 | 约 100 万条记录、每条 8 B 时，基础版客户端存储 0.2 MB，每次摊销计算 0.2 ms，通信 11.14 KB。可验证版的摊销计算量仍为次线性。 |
| ISIT 2026 | **itAPIR**<br>[Information-Theoretic Authenticated PIR: From PIR-RV To APIR](https://arxiv.org/abs/2604.22505) | 验证失败也不能泄露用户查了哪一项 | 如果结果验证协议满足文中的附加条件，转换后不会增加通信量或计算量。 |
| S&amp;P 2026 | **小存储可验证 PIR**<br>[Verifiable PIR with Small Client Storage](https://doi.org/10.1109/SP63933.2026.00024) | 可验证查询的常驻空间降到 KiB 级 | 8 GiB 库上，客户端常驻存储仅 512 KiB，约为 VeriSimplePIR 的 1/2000。在线延迟相近，服务器吞吐约为 VeriSimplePIR 的 40%。 |
| ITC 2025 | **恶意 PIR 的安全定义**<br>[On the Definition of Malicious Private Information Retrieval](https://doi.org/10.4230/LIPIcs.ITC.2025.8) | 用户一旦中止，服务器会猜出所查内容吗？ | 要求每次都能恢复正确结果时，两种定义等价。允许中止时，论文修改了 TCC 2022 的转换方法，使之满足更强的模拟安全定义。 |
| CRYPTO 2025 | **通用恶意安全编译器**<br>[Malicious Security for PIR (Almost) for Free](https://eprint.iacr.org/2024/964) | 用纠错码应对服务器恶意作答 | 无需额外密码假设。若底层采用 STOC 2023 的双高效 PIR，在线通信量和双方计算量仍是多对数级。实际运行时仍需编码和多次读取。 |
| USENIX Security 2024 | **VeriSimplePIR**<br>[VeriSimplePIR: Verifiability in SimplePIR at No Online Cost for Honest Servers](https://www.usenix.org/conference/usenixsecurity24/presentation/de-castro) | 一次离线证明，逐次核验 SimplePIR 回答 | 诚实服务器的在线计算量与 SimplePIR 基本相同，在线通信量为其 1.1–1.5 倍。若客户端检出错误，则需重新生成离线证明。 |
| EUROCRYPT 2024 | **主动安全编译器**<br>[Efficient and Generic Methods to Achieve Active Security in Private Information Retrieval and More Advanced Database Search](https://doi.org/10.1007/978-3-031-58740-5_4) | 把半诚实协议改成能容忍服务器作恶的协议 | 通信与计算的额外倍率只依赖服务器数量的多项式。相对以往方案，PIR 的计算复杂度对服务器数的依赖有指数级改善。 |
| CRYPTO 2024 | **完全恶意安全的 APIR**<br>[Fully Malicious Authenticated PIR](https://doi.org/10.1007/978-3-031-68400-5_4) | 初始承诺也不必信任服务器 | 沿用 DDH 假设，通信和客户端计算均为平方根级。通过 k 次验证后，服务器仍可破坏中止隐私的概率上界为 2⁻ᵏ。 |
| USENIX Security 2023 | **Authenticated PIR**<br>[Authenticated Private Information Retrieval](https://www.usenix.org/conference/usenixsecurity23/presentation/colombo) | 检查返回记录是否与指定数据库一致 | 在含 350 万把 PGP 公钥的 3 GiB 数据库上，双服务器查询耗时不到 1.2 核秒。单服务器版的开销约为当时无认证方案的 30–100 倍。 |
| ISIT 2023 | **双服务器结果验证**<br>[Two-Server Private Information Retrieval with Optimized Download Rate and Result Verification](https://arxiv.org/abs/2301.11730) | 两台服务器中一台答错，客户端可检出 | 计算安全的私下验证版本用同态哈希缩小证明，下载率可接近 1/2，与无验证版相近。该指标未计上传，查询隐私为信息论级。 |
| TCC 2022 | **vPIR · 数据库属性**<br>[Verifiable Private Information Retrieval](https://eprint.iacr.org/2022/1560) | 让服务器证明数据库满足指定条件 | 对能以有限状态单遍检查的属性，一轮即可返回答案和证明，总通信次线性。公开验证版本依赖 LWE 或 DLIN 等假设。 |

## 应用与扩展

| 会议与年份 | 论文 | 贡献 | 效率与限制 |
| --- | --- | --- | --- |
| CRYPTO 2026<br>邻近研究 | **ASL-PIR**<br>[Dishonest-Majority Secure Computation via PIR-Authenticated Multiplication Triples](https://doi.org/10.1007/978-3-032-35418-1_15) | 用一次稀疏检索核验一组乘法 | 两方布尔计算、统计安全参数 40 时，对比用相关性生成器直接产生认证三元组，论文估算计算快 3–8 倍，通信相近。 |
| CCS 2026<br>邻近研究 | **FROST / RePIR**<br>[Efficient Single-Round Obfuscation of Search and Result Patterns in Searchable Encryption](https://eprint.iacr.org/2026/1471) | 减少重复搜索时泄露的查询与结果规律 | 只需一轮交互。论文中完整的 FROST 搜索比差分隐私基线 OSSE 快 460–10,012 倍。该比较针对带噪搜索，并非普通 PIR 的加速倍数。 |
| INFOCOM 2026 | **PIR-DSN**<br>[PIR-DSN: A Decentralized Storage Network Supporting Private Information Retrieval](https://doi.org/10.1109/INFOCOM59046.2026.11571219) | 把文件标识映射为紧凑下标，再做私密检索 | 论文与三个存储系统比较，上传和删除开销相近，检索延迟有所提高但吞吐仍可比。需要维护映射和副本。 |
| ICLR 2026<br>邻近研究 | **Pisces**<br>[Pisces: Cryptography-based Private Retrieval-Augmented Generation with Dual-Path Retrieval](https://proceedings.iclr.cc/paper_files/paper/2026/hash/6529ad2d7e2cf7bbc76785684b794d57-Abstract-Conference.html) | 用私密检索为生成模型提供文档片段 | 大规模数据集上，语义检索先筛后排比直接精排省时 41.21%，上、下行开销均降 68.77%。这是检索环节的收益。 |
| USENIX Security 2026<br>邻近研究 | **PRC 匿名凭证撤销**<br>[Do You Need a Receipt? Anonymous Credential Revocation at Continental Scale via Private Record Certification](https://www.usenix.org/conference/usenixsecurity26/presentation/edalatnejad) | 证明凭证仍有效，同时隐藏查询目标 | 超过 10 亿条凭证时，原型一次证明请求仍低于 1 秒。处理 100 万次请求，每台服务器的在线成本估算约 2.5 美元。 |
| ICLR 2025<br>邻近研究 | **Pacmann**<br>[Pacmann: Efficient Private Approximate Nearest Neighbor Search](https://proceedings.iclr.cc/paper_files/paper/2025/hash/391d50b3fe1c59b3e2b8b644e0c8fe81-Abstract-Conference.html) | 私密读取局部图，搜索相似向量 | 最高一亿向量的实验中，相比此前私密近邻检索，计算时间最多降低 62%，端到端延迟最多降低 22%。只能保证近似结果。 |
| S&amp;P 2025 | **Peer2PIR**<br>[Peer2PIR: Private Queries for IPFS](https://arxiv.org/abs/2405.17307) | 隐藏 IPFS 上的节点、提供者与文件查询 | 推荐的私密节点路由配置每次约 295 KB、60 ms。大块内容获取明显更慢，不能把节点路由速度当作完整下载速度。 |
| CCS 2025<br>邻近研究 | **SlicedPIR**<br>[SlicedPIR: Offloading Heavyweight Work with NTT](https://doi.org/10.1145/3719027.3765154) | 只分发每台设备需要计算的多项式片段 | 与 DPIR 的私密消息基线相比，原型的网络用量减少超过 95%。仍依赖参与设备分担工作，性能受可用算力和网络影响。 |
| USENIX Security 2025<br>邻近研究 | **Suda**<br>[Suda: An Efficient and Secure Unbalanced Data Alignment Framework for Vertical Privacy-Preserving Machine Learning](https://www.usenix.org/conference/usenixsecurity25/presentation/song-lushan) | 双方只取共同样本的特征，供联合训练使用 | 与文中基线相比，批量 PIR 的服务器速度最高提升至 11.53 倍。用于数据对齐时，通信量缩至此前的约 1/31 至 1/211。 |
| CCS 2025<br>邻近研究 | **Toss**<br>[Toss: Garbled PIR from Table-Only Stacking](https://doi.org/10.1145/3719027.3744831) | 让安全两方计算中的查表更省带宽 | 在 2²⁰ 行、每行 8 比特的实验中，通信量低于 logrow 的 1/31。在 100 Mbps 网络下，每秒查询次数从约 10.6 升至 81，计算仍需处理全表。 |
| S&amp;P 2025 | **TreePIR · 默克尔树**<br>[TreePIR: Efficient Private Retrieval of Merkle Proofs via Tree Colorings with Fast Indexing and Zero Storage Overhead](https://doi.org/10.1109/SP61157.2025.00032) | 给树节点分桶，一次取回整条默克尔证明 | 在 2¹⁰–2²⁴ 个叶子的测试中，比概率批编码少约 2/3 存储，索引快 19–160 倍。收益依赖树形结构，和 2023 年同名协议不同。 |
| CCS 2024 | **DPIR**<br>[Distributed PIR: Scaling Private Messaging via the Users’ Machines](https://eprint.iacr.org/2024/978) | 收信者按收信量分担服务器计算 | 约 250 台客户端设备各贡献一个核心时，论文报告相对 Pung、Addra 分别提升约 4.31 倍、3.25 倍。需要参与者持续提供算力。 |
| CCS 2024<br>邻近研究 | **HomeRun**<br>[HomeRun: High-efficiency Oblivious Message Retrieval, Unrestricted](https://eprint.iacr.org/2024/188) | 收信数量不再受预设上限约束 | 作者的单线程广域网实验中，服务器总运行时间约为 Liu 等人 OMR 的 1/3830。换用两台不串通服务器，安全模型有变化。 |
| NDSS 2024<br>邻近研究 | **私密聚合查询**<br>[Private Aggregate Queries to Untrusted Databases](https://doi.org/10.14722/ndss.2024.241211) | 一轮取回筛选后的统计结果 | 百万条推文、约三千个账号中选一个的实验，单台服务器约 14 ms 生成结果。这是预建索引下的计算时间，未含端到端开销。 |
| PVLDB 2023<br>邻近研究 | **SPG / SqueezePIR**<br>[SPG: Structure-Private Graph Database via SqueezePIR](https://www.vldb.org/pvldb/vol16/p1615-liang.pdf) | 用低秩压缩加快图节点特征的私密读取 | 作者报告，SqueezePIR 相对 FastPIR 平均加速 11.85 倍，准确率损失小于 2%。关键前提是任务可以容忍近似结果。 |
| SOSP 2023<br>邻近研究 | **Tiptoe**<br>[Private Web Search with Tiptoe](https://people.eecs.berkeley.edu/~henrycg/pubs/tiptoe/) | 把私密网页搜索转成向量近邻查询 | 45 台机器搜索 3.6 亿个网页，端到端约 2.7 秒、共 145 核秒，通信 56.9 MiB，其中 42.2 MiB 可在用户输入前完成。 |
| EUROCRYPT 2022<br>邻近研究 | **GCWise**<br>[Garbled Circuits with Sublinear Evaluator](https://web.cs.ucla.edu/~rafail/PUBLIC/264.html) | 在混淆电路中按秘密下标查表 | 有 b 个分支时，发送的材料量和执行方工作量都约为 √b，生成方仍需约 b 的工作量（略去对数因子）。这是电路模型下的成本。 |
| CRYPTO 2022<br>邻近研究 | **OMR**<br>[Oblivious Message Retrieval](https://eprint.iacr.org/2021/1256) | 不知道下标也能私密收信 | 原文估算服务器每扫描 100 万条消息约花费 1 美元，收件人解码时间在约 20 毫秒以内。 |
| USENIX Security 2021 | **Checklist**<br>[Private Blocklist Lookups with Checklist](https://www.usenix.org/conference/usenixsecurity21/presentation/kogan) | 查网址黑名单时连哈希前缀也保密 | 在 Firefox 安全浏览实验中，相对先前的双服务器 PIR，服务端总成本降至约 1/6.7。相比原先泄露部分哈希的方式，通信约增至 3.3 倍。 |
| SOSP 2021<br>邻近研究 | **Coeus**<br>[Coeus: A System for Oblivious Document Ranking and Retrieval](https://eprint.iacr.org/2022/154) | 隐藏搜索词、文档排名和阅读选择 | 500 万篇英文维基文档、64K 词表、143 台云主机的实验中，排序并取回一篇约 3.9 秒，比文中的基线快约 24 倍。 |
| ISIT 2021 | **LV-PIR 容量**<br>[On the Capacity of Latent Variable Private Information Retrieval](https://doi.org/10.1109/ISIT45174.2021.9517754) | 给出只保护敏感属性时的最优下载量 | 最优下载量由联合分布决定，但最优方案需穷举子集查询，计算可能难以承受。论文还提供两个省计算但未必最优的版本。 |
| ASIACRYPT 2021<br>邻近研究 | **PIR with Default**<br>[Private Join and Compute from PIR with Default](https://doi.org/10.1007/978-3-030-92075-3_21) | 查不到就返回默认值，隐藏交集大小 | 2²⁵ 条记录上做 256 次查询，论文示例通信 44 MB。一个版本需摊销线性离线通信，另一个版本省通信但计算更重。 |
| PETS 2021<br>邻近研究 | **PIRSONA**<br>[You May Also Like... Privacy: Recommendation Systems Meet PIR](https://petsymposium.org/popets/2021/popets-2021-0059.php) | 不公开阅读历史也能获得个性化推荐 | MovieLens 100K 数据集、画像维度 4 时，为 943 位用户各生成一项推荐约需 11±4 秒。该时间不含前面的训练。 |
| TCC 2021<br>邻近研究 | **Random-Index PIR**<br>[Random-Index PIR and Applications](https://iacr.org/archive/tcc2021/130420124/130420124.pdf) | 由协议私下抽取记录，用户无需指定下标 | 双服务器版本无需预处理，也无需客户端发送查询，就可做到信息论隐私。代价是无法直接指定目标。不限交互轮数时可与普通 PIR 相互转换。 |
| ISIT 2020 | **LV-PIR**<br>[Latent-variable Private Information Retrieval](https://doi.org/10.1109/ISIT44484.2020.9174451) | 只保护敏感属性，下载量还能降多少？ | 在单服务器信息论模型中，传统完全隐私要下载全部 K 条消息。只保护属性时，下载量可随关联结构降低，未必能隐藏具体下标。 |
| ACSAC 2020<br>邻近研究 | **Talek**<br>[Talek: Private Group Messaging with Hidden Access Patterns](https://eprint.iacr.org/2020/066) | 让服务器看不出谁在读哪个群组 | 至少需要一台服务器诚实。在论文的 3.2 万活跃用户实验中，平均端到端消息延迟约为 1.7 秒，服务器仍承担扫描工作。 |
| PETS 2018<br>邻近研究 | **PIR-PSI**<br>[PIR-PSI: Scaling Private Contact Discovery](https://petsymposium.org/popets/2018/popets-2018-0037.php) | 找出已注册好友，保密整份通讯录 | 客户端 1,024 位联系人、服务端约 6,700 万条记录的多线程实验中，用时 1.36 秒，通信 4.28 MiB。 |
