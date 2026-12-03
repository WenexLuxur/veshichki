# Мои вещички

Мини-сайт для списков вещей с картинками: коллаж на металлической сетке с прищепками, стикеры, темы оформления, аккаунты по паролю.

Сайт: https://karpinengeorgij-lab.github.io/Wenex/veshichki/

## Где хранятся данные

Пока `veshichki/config.js` пустой, списки сохраняются в браузере устройства.
Чтобы аккаунты работали на всех устройствах, нужен бесплатный проект Supabase:

1. Создать проект на supabase.com.
2. В SQL Editor выполнить `veshichki/supabase.sql`.
3. Из Project Settings → API вписать в `veshichki/config.js` Project URL и ключ `anon public`.
