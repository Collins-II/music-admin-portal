import NextAuth from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';
import User from '@/lib/database/models/user';
import { connectToDatabase } from '@/lib/database';

export const authOptions = {
providers: [
CredentialsProvider({
name: 'Credentials',
credentials: { email: { label: "Email" }, password: { label: "Password" } },
async authorize(credentials) {
await connectToDatabase();
const user = await User.findOne({ email: credentials!.email });
if (!user) return null;
// verify password (bcrypt)
return { id: user._id.toString(), name: user.name, email: user.email };
}
})
],
session: { strategy: 'jwt' },
};
export default NextAuth(authOptions as any);