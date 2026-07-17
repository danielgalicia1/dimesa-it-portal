alter type public.portal_role
  add value if not exists 'superadmin' before 'administrator';
