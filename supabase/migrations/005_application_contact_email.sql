-- Owner contact email: used only to tell applicants their application/server status
-- (approved, suspended, removed). Nullable so applications made before this stay valid;
-- the app form requires it for new ones.
alter table public.owner_applications
  add column if not exists contact_email text
  check (contact_email is null or (char_length(contact_email) <= 254 and contact_email ~ '^[^@\s]+@[^@\s]+\.[^@\s]+$'));

grant insert (contact_email) on public.owner_applications to authenticated;
