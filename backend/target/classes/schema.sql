CREATE TABLE IF NOT EXISTS contact_messages (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    first_name STRING NOT NULL,
    email STRING NOT NULL,
    message STRING, -- optional for footer form
    source STRING NOT NULL, -- "contact_page", "footer_form", "header_form"
    created_at TIMESTAMPTZ DEFAULT now()
);
