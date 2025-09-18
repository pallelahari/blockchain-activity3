<img width="836" height="629" alt="Screenshot from 2025-09-18 11-07-34" src="https://github.com/user-attachments/assets/b955fc35-6f79-4e46-b34a-b7b312415e7d" />
<img width="836" height="629" alt="Screenshot from 2025-09-18 11-07-42" src="https://github.com/user-attachments/assets/d053f1f7-3a39-4d3c-b604-32344c1bef14" />
<img width="836" height="629" alt="Screenshot from 2025-09-18 11-07-51" src="https://github.com/user-attachments/assets/50b2c1c8-2f1f-42c1-87be-1fcbb7e94363" />
<img width="836" height="629" alt="Screenshot from 2025-09-18 11-09-28" src="https://github.com/user-attachments/assets/fc0426f4-0aa4-4e7e-bc7b-c45c82046fb5" />
<img width="836" height="629" alt="Screenshot from 2025-09-18 11-09-33" src="https://github.com/user-attachments/assets/45b00ab8-28a1-44e3-9e77-f951106822ab" />
<img width="836" height="629" alt="Screenshot from 2025-09-18 11-09-42" src="https://github.com/user-attachments/assets/8ee0e9c4-583c-4f08-8034-3b869f918067" />
<img width="836" height="629" alt="Screenshot from 2025-09-18 11-09-51" src="https://github.com/user-attachments/assets/464d45f7-c8a6-4c35-a26c-bdb414996a63" />
<img width="836" height="629" alt="Screenshot from 2025-09-18 11-09-58" src="https://github.com/user-attachments/assets/11b4a1f6-026b-4de4-ba51-881d8813828d" />
<img width="836" height="629" alt="Screenshot from 2025-09-18 11-10-04" src="https://github.com/user-attachments/<img width="836" height="629" alt="Screenshot from 2025-09-18 11-10-20" src="https://github.com/user-attachments/assets/7b453ac8-a3c6-48c3-8598-6592535feffc" />
assets/3f28f66b-131e-4470-af49-64445c8beae1" />
<img width="836" height="629" alt="Screenshot from 2025-09-18 11-10-10" src="https://github.com/user-attachments/assets/911ca38a-0496-4434-974a-19635f1310ef" />
<img width="399" height="598" alt="Screenshot from 2025-09-18 18-49-28" src="https://github.com/user-attachments/assets/1a1cb37e-9e12-4ce0-b787-a781ad8c02c9" />

Why Our Airdrop is Gas-Aware

Our airdrop contract is designed with gas efficiency in mind to minimize costs for both deployers and participants:

Custom Errors – Instead of long require strings, we use custom errors. These save significant gas by avoiding expensive string storage in revert messages.

Calldata Usage – Input arrays (recipients, amounts) are passed as calldata, preventing unnecessary memory copying and reducing gas usage.

Unchecked Loops – We use unchecked { ++i; } in for loops where overflow is impossible (e.g., bounded iterations). This avoids redundant overflow checks and cuts loop overhead.

Single Transaction Amortization – The airdrop is executed in one batched transaction, amortizing fixed gas costs across all transfers. This is far cheaper than sending individual transfers.

Together, these optimizations ensure our airdrop is gas-aware, scalable, and cost-efficient for large token distributions.
