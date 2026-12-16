CREATE TABLE public.solar_enquiries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT,
  property_type TEXT,
  ownership TEXT,
  bill_rupees NUMERIC,
  pincode TEXT,
  backup TEXT,
  estimate JSONB,
  source TEXT NOT NULL DEFAULT 'quote'
);
GRANT ALL ON public.solar_enquiries TO service_role;
ALTER TABLE public.solar_enquiries ENABLE ROW LEVEL SECURITY;