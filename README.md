# Советский Николаевск · Город на Амуре

**[Открыть панораму](https://wolfiejustfine.github.io/soviet-nikolaevsk-panorama/)** · [Классический атлас](https://wolfiejustfine.github.io/soviet-nikolaevsk-panorama/atlas.html) · [Каталог объектов](https://wolfiejustfine.github.io/soviet-nikolaevsk-panorama/atlas.html#catalog)

Как менялся Николаевск-на-Амуре с 1918 по 1991 год? Выберите год, найдите знакомую улицу и откройте карточку здания. На карте можно проследить историю города и района, отыскать архивные фотографии и посмотреть, какими маршрутами ходил транспорт.

[![Панорама Николаевска-на-Амуре в 1984 году](panorama-preview.jpg)](https://wolfiejustfine.github.io/soviet-nikolaevsk-panorama/)

## Версия 202 · Озерпах с воды

- [Прогулка по берегу](https://wolfiejustfine.github.io/soviet-nikolaevsk-panorama/#coast/1945) ведёт от мастерских 1941 года до рыбобазы и лесоучастка 1989 года.
- [Рабочие берега](https://wolfiejustfine.github.io/soviet-nikolaevsk-panorama/#shores/ozerpakh) позволяют сравнить Озерпах на трёх картах и открыть источники по каждому объекту.
- В [консервном цехе](https://wolfiejustfine.github.io/soviet-nikolaevsk-panorama/#architecture/ozcans@1945) можно сопоставить пуск, наладку и работу завода в путину.
- У [причала с краном](https://wolfiejustfine.github.io/soviet-nikolaevsk-panorama/#architecture/ozcrane) можно сменить ракурс и проследить за движением катера с кунгасами.

[План развития и материалы исследований](ROADMAP.md)

## С чего начать

- Передвиньте ползунок внизу экрана или нажмите на год. Кнопка воспроизведения запустит смену лет.
- Откройте **«Летопись»**, чтобы прочитать о событиях выбранного года. Полная [летопись Николаевска-на-Амуре](https://wolfiejustfine.github.io/nikolaevsk-sovet/) доступна отдельно.
- В меню **«Места и район»** выберите точку обзора. В разделе **«Экскурсии и транспорт»** можно отправиться в поездку.
- Перетаскивайте карту мышью. Для поворота и наклона удерживайте Shift или правую кнопку мыши. Колесо меняет масштаб. На сенсорном экране используйте два пальца.

## Классический атлас

[![Атлас города и Амура с карточкой стройки 1991 года](atlas-preview.jpg)](https://wolfiejustfine.github.io/soviet-nikolaevsk-panorama/atlas.html?year=1991)

В атласе можно посмотреть стройки выбранного года и перейти к отдельным объектам. [Открыть 1991 год](https://wolfiejustfine.github.io/soviet-nikolaevsk-panorama/atlas.html?year=1991).

## Точность и источники

Береговая линия и улицы основаны на современной карте. Пунктир показывает примерный район поиска объекта. Архитектурные детали, растительность и движение транспорта реконструированы условно. В меню слоёв можно скрыть здания, для которых нет подтверждённой советской даты.

Ссылки на исторические материалы приведены в карточках объектов и записях летописи. Геоданные © [участники OpenStreetMap](https://www.openstreetmap.org/copyright) (ODbL), рельеф [Terrarium](https://registry.opendata.aws/terrain-tiles/), земной покров [ESA WorldCover 2021](https://esa-worldcover.org/) (CC BY 4.0). Визуальный ориентир — [Living Boston](https://github.com/RealMithrandir/living-boston).

## Локальный запуск

Из корня проекта запустите статический сервер с помощью Python 3.

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Откройте [панораму](http://127.0.0.1:8000/) или [атлас](http://127.0.0.1:8000/atlas.html). Сборка и установка пакетов не требуются.
