const key = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVpbnV3aGJ2aWxwamZhd2Vpd2N2bSIsInJvbGUiOiJhbm9uIiwiaWF0IjoxNzEzNTY4MDQ4LCJleHAiOjIwMjkxNDQwNDh9.p4Nf_qE8vD_Nf_qE8vD_Nf_qE8vD_Nf_qE8vD_Nf_qE';
const payload = key.split('.')[1];
const decoded = Buffer.from(payload, 'base64').toString();
console.log('Payload Decodificado:', decoded);
