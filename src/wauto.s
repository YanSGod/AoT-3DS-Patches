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
bne done
push {r0-r3,r12,lr}
mov r0,#0
mov r1,#0x20000
mov r2,#0
svc #0x2a
cmp r0,#0
cmpeq r2,#0
bne failed
cmp r1,#1
cmpne r1,#2
failed:
pop {r0-r3,r12,lr}
bne done
orr r2,r2,#2
done:
str r2,[r0],#4
.word 0xeeeeeeee
addr: .word 0x1802ee00
dims: .word 0x02000100
