.syntax unified
.arm
.text
ldr r3,[r4]
bic r3,r3,#0x40000
ldr r12,addr
cmp r3,r12
ldreq r3,[r4,#4]
ldreq r12,dims
cmpeq r3,r12
andeq r3,r2,#6
cmpeq r3,#4
orreq r2,r2,#2
str r2,[r0],#4
.word 0xeeeeeeee
addr: .word 0x1802ee00
dims: .word 0x02000100
