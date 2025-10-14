 export const dynamic = "force-dynamic";

import NextAuth from "next-auth";
import GitHubProvider from "next-auth/providers/github";
import mongoose from "mongoose";
import connectDb from "@/db/connectDb";
import User from "@/model/User"

 export const authOptions = {
  providers: [
    GitHubProvider({
      clientId: process.env.GITHUB_ID,
      clientSecret: process.env.GITHUB_SECRET,
    }),
  ],

  callbacks: {
    async signIn({ user, account, profile }) {
      if (account.provider === "github") {
        try {
          console.log(user);
          await connectDb();
           
          // Use user.email directly
          const existingUser = await User.findOne({ email: user.email });

          if (!existingUser) {
            await User.create({
              email: user.email,
               username: user.email.split("@")[0],
            });
          }

          return true;
        } catch (error) {
          console.error("Error in signIn callback:", error);
          return false;
        }
      }

      return false; // deny other providers, if any
    },

     async session({ session, user }) {
      try {
        await connectDb();
        const dbUser = await User.findOne({ email: session.user.email });
        
        if (dbUser) {
          session.user.name = dbUser.username;
        } else {
          // Fallback if user not found in database
          session.user.name = session.user.email.split("@")[0];
        }
        
        return session;
      } catch (error) {
        console.error("Error in session callback:", error);
        // Fallback to email-based username if database fails
        session.user.name = session.user.email.split("@")[0];
        console.log(session);
        return session;
      }
    },
  }
};

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };