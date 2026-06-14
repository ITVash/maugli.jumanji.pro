import { prisma } from "./prisma-client"
import { pbkdf2Sync, randomBytes } from 'crypto';
function hashPassword(password: string): string {
  const salt = randomBytes(16).toString('hex');
  const hash = pbkdf2Sync(password, salt, 1000, 64, 'sha512').toString('hex');
  return `${salt}:${hash}`;
}
async function up() {
	await prisma.user.createMany({
		data: [
			{
				username: 'admin',
      email: 'vash_dn@mail.ru',
      password: hashPassword('dtkjcbgtl2020'),
      role: 'ADMIN',
			},
			{
				username: 'manager',
      email: 'manager@jumanji-dnr.ru',
      password: hashPassword('dtkjcbgtl2026'),
      role: 'CONTENT_MANAGER',
			},
		],
	})
	
}
async function down() {
	await prisma.$executeRaw`TRUNCATE TABLE "User" RESTART IDENTITY CASCADE`
}

async function main() {
	try {
		await down()
		await up()
	} catch (e) {
		console.error(e)
	}
}

main()
	.then(async () => {
		await prisma.$disconnect()
	})
	.catch(async (e) => {
		console.error(e)
		await prisma.$disconnect()
		process.exit(1)
	})
