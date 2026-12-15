.syntax unified
.arm
.text
ldr r3,[r4,#-0x40]
cmp r3,#0x1f000000
ldrne r5,aux
cmpne r3,r5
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
ldr r5,aux
cmp r3,r5
ldreq r5,[r4,#-0x1c]
cmpeq r5,#0
moveq r1,#0
ldreq r2,header
beq done
cmp r3,#0x1f000000
ldreq r3,[r4,#-0x1c]
ldreq r5,vdepth
cmpeq r3,r5
ldreq r1,depth
ldreq r2,header
done:
stmia r0!,{r1,r2,r6,r7}
.word 0xeeeeeeee
aux: .word 0x1f02ee00
header: .word 0xf011c
depth: .word 0x3060000
vdepth: .word 0x1f300000
