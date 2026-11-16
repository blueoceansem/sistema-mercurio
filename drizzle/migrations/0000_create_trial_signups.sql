CREATE TABLE public.trial_signups (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  email text NOT NULL,
  whatsapp text NOT NULL,
  company text NOT NULL,
  current_system text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT INSERT ON public.trial_signups TO anon, authenticated;
GRANT ALL ON public.trial_signups TO service_role;
ALTER TABLE public.trial_signups ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can submit" ON public.trial_signups FOR INSERT TO anon, authenticated
WITH CHECK (char_length(full_name) BETWEEN 2 AND 120 AND char_length(email) BETWEEN 5 AND 200 AND char_length(whatsapp) BETWEEN 8 AND 30 AND char_length(company) BETWEEN 1 AND 160 AND char_length(current_system) BETWEEN 1 AND 160);