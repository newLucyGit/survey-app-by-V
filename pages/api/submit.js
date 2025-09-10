// Next.js API route support: https://nextjs.org/docs/api-routes/introduction

import { supabase } from "../../lib/supabaseClient";

export default async function handler(req, res) {
  if (req.method === "POST") {
    const { name, email, feedback } = req.body;

    const { data, error } = await supabase
      .from("survey_responses")
      .insert([{ name, email, feedback }]);

    if (error) return res.status(400).json({ error: error.message });
    return res.status(200).json({ message: "Response submitted", data });
  } else {
    res.setHeader("Allow", ["POST"]);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}
