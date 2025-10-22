import { faker } from "@faker-js/faker";
import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = "https://kwhpoudhjhbfvwbixxcn.supabase.co";
const SUPABASE_SECRET_KEY = "sb_secret_FUHnUcmmCOLvm9C-7jeB3Q_N-uKwM6_";

if (!SUPABASE_URL || !SUPABASE_SECRET_KEY) {
  throw new Error("Supabase URL or Secret Key not found.");
}

const supabaseAdmin = createClient(SUPABASE_URL, SUPABASE_SECRET_KEY);

export const seed = async () => {
  try {
    console.log("Start seeding...");

    // Sign up a user
    const name = faker.person.fullName();
    const email = faker.internet.email();
    const password = "Password123";

    const {
      data: { user },
      error: signUpError,
    } = await supabaseAdmin.auth.signUp({
      email,
      password,
    });

    if (signUpError) {
      console.error("Error signing up:", signUpError);
      return;
    }

    if (!user) {
      console.error("User not created");
      return;
    }

    // Insert into public.users
    const { error: insertUserError } = await supabaseAdmin
      .from("users")
      .insert({
        id: user.id,
        name,
        email,
        image_url: faker.image.avatar(),
      });

    if (insertUserError) {
      console.error("Error inserting user:", insertUserError);
      return;
    }

    // Create 5 wallets
    const wallets = [];
    for (let i = 0; i < 5; i++) {
      const walletName = faker.finance.accountName();
      const { data: wallet, error: walletError } = await supabaseAdmin
        .from("wallets")
        .insert({
          name: walletName,
          amount: 0,
          total_income: 0,
          total_expense: 0,
          user_id: user.id,
          image_url: faker.image.url({ width: 200, height: 200 }),
        })
        .select()
        .single();

      if (walletError) {
        console.error("Error creating wallet:", walletError);
        continue;
      }

      wallets.push(wallet);
    }

    // Categories for transactions
    const expenseCategories = [
      "groceries",
      "rent",
      "utilities",
      "transportation",
      "entertainment",
      "dining",
      "health",
      "insurance",
      "savings",
      "clothing",
      "personal",
      "others",
    ];

    const now = new Date();

    // For each wallet, create transactions
    for (const wallet of wallets) {
      let totalIncome = 0;
      let totalExpense = 0;

      // Transactions for last 7 days
      const numTx7 = faker.number.int({ min: 5, max: 10 });
      for (let i = 0; i < numTx7; i++) {
        const type = faker.helpers.arrayElement(["income", "expense"]);
        const amount = faker.number.int({ min: 100, max: 10000 });
        const category =
          type === "expense"
            ? faker.helpers.arrayElement(expenseCategories)
            : "income";
        const description = faker.lorem.sentence();
        const date = faker.date.between({
          from: new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000),
          to: now,
        });

        const { error: txError } = await supabaseAdmin
          .from("transactions")
          .insert({
            type,
            amount,
            category,
            date,
            description,
            image_url: faker.image.url({ width: 200, height: 200 }),
            user_id: user.id,
            wallet_id: wallet.id,
          });

        if (txError) {
          console.error("Error creating transaction:", txError);
        } else {
          if (type === "income") totalIncome += amount;
          else totalExpense += amount;
        }
      }

      // Transactions for last 30 days
      const numTx30 = faker.number.int({ min: 10, max: 20 });
      for (let i = 0; i < numTx30; i++) {
        const type = faker.helpers.arrayElement(["income", "expense"]);
        const amount = faker.number.int({ min: 100, max: 10000 });
        const category =
          type === "expense"
            ? faker.helpers.arrayElement(expenseCategories)
            : "income";
        const description = faker.lorem.sentence();
        const date = faker.date.between({
          from: new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000),
          to: now,
        });

        const { error: txError } = await supabaseAdmin
          .from("transactions")
          .insert({
            type,
            amount,
            category,
            date,
            description,
            image_url: faker.image.url({ width: 200, height: 200 }),
            user_id: user.id,
            wallet_id: wallet.id,
          });

        if (txError) {
          console.error("Error creating transaction:", txError);
        } else {
          if (type === "income") totalIncome += amount;
          else totalExpense += amount;
        }
      }

      // Transactions for last 12 months
      const numTx12 = faker.number.int({ min: 20, max: 50 });
      for (let i = 0; i < numTx12; i++) {
        const type = faker.helpers.arrayElement(["income", "expense"]);
        const amount = faker.number.int({ min: 100, max: 10000 });
        const category =
          type === "expense"
            ? faker.helpers.arrayElement(expenseCategories)
            : "income";
        const description = faker.lorem.sentence();
        const date = faker.date.between({
          from: new Date(now.getTime() - 365 * 24 * 60 * 60 * 1000),
          to: now,
        });

        const { error: txError } = await supabaseAdmin
          .from("transactions")
          .insert({
            type,
            amount,
            category,
            date,
            description,
            image_url: faker.image.url({ width: 200, height: 200 }),
            user_id: user.id,
            wallet_id: wallet.id,
          });

        if (txError) {
          console.error("Error creating transaction:", txError);
        } else {
          if (type === "income") totalIncome += amount;
          else totalExpense += amount;
        }
      }

      // Update wallet totals
      const { error: updateError } = await supabaseAdmin
        .from("wallets")
        .update({
          total_income: totalIncome,
          total_expense: totalExpense,
          amount: totalIncome - totalExpense,
        })
        .eq("id", wallet.id);

      if (updateError) {
        console.error("Error updating wallet:", updateError);
      }
    }

    console.log("Seeding completed successfully");
    console.log(
      `Use this credential to login:\nemail: ${email}, password: ${password}`
    );
  } catch (error) {
    console.error("Error in seeding:", error);
  }
};

seed();
