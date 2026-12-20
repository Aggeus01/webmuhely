-- Elofizetesi csomagok (Admin > Beallitasok > Elofizetesi csomagok).
-- A csomagok listaja az app_settings.data.plans mezoben van (uj tabla nem kell),
-- itt csak azt taroljuk, ki melyik csomagban van. Ures (null) = az alapertelmezett csomag.
-- Elotte az ai-koltseg.sql-nek lefutva kell lennie. Tobbszor is lefuttathato.
alter table public.user_settings add column if not exists plan text;
