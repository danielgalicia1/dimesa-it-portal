alter type public.asset_status
  add value if not exists 'in_operation' after 'assigned';
