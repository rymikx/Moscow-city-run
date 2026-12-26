# Moscow City Run

Трёхполосный 3D-раннер по семи районам Москвы.

## Запуск

Выполни `python build.py` из корня проекта с Python 3.10+ и открой `dist/moscow-city-run.html`. Игра работает локально без интернета. Для перемещения используй стрелки, WASD или свайпы. Пробел отвечает за прыжок, P и Esc — за паузу.

Команда `python build.py --yandex` создаёт `dist/yandex.zip` для проверки SDK в черновике Яндекс Игр. Авторизация, облако, реклама и платежи требуют проверки на площадке.

## Android

Для тестовой сборки нужны Python 3.10+, JDK 17+ и Android SDK с платформой 36 и Build Tools 36.0.0. Укажи пути через JAVA_HOME и ANDROID_HOME или параметры `--jdk` и `--sdk`.

```sh
python android/build_apk.py
```

Скрипт создаёт `dist/Moscow-City-Run-debug.apk`, проверяет подпись, выравнивание и совпадение HTML внутри пакета. Установка на выбранное тестовое устройство выполняется через `adb -s SERIAL install -r dist/Moscow-City-Run-debug.apk`. Сохраняй `dist/android/debug.keystore` между локальными обновлениями. Этот ключ предназначен только для отладки.

Для проверки веб-части Android выполни `python build.py --android`, затем `npm --prefix tests run android` с зависимостями тестов и Chrome. На Android проверь также холодный запуск, поворот, сворачивание, системный возврат, обновление APK и звук на устройстве.

## Курьер

Готовая модель находится в [assets/courier.glb](assets/courier.glb). После изменений в [tools/courier](tools/courier) выполни из корня проекта `python tools/courier/build.py`, затем `python build.py`. Для генерации нужна только стандартная библиотека Python.

## Проверки

Сначала собери локальную версию. В каталоге `tests` выполни `npm install --ignore-scripts`, затем `npm test`. Симуляция использует jsdom и проверяет логику без GPU. Для проверки экранов в установленном Chrome запусти `npm run browser`. Переменная SHOTS задаёт каталог для скриншотов.

[План разработки](PROJECT_ROADMAP.md) · [Архитектура](PROJECT.md) · [Ресурсы и лицензии](docs/ASSETS.md)
