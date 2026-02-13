/* 
  utils = utilities → вспомогательные функции.
  Это файл (или папка), где лежат общие функции, которые можно использовать в разных местах проекта.
  Что обычно лежит внутри utils.js
  1️⃣ Форматирование данных
  2️⃣ Работа с токеном / localStorage
  3️⃣ Валидация
  4️⃣ Работа с временем
  5️⃣ Хелперы для Firebase
*/

const ERROR_CODE = {
  INVALID_LOGIN_CREDENTIALS: 'Неверный email или пароль',
  EMAIL_NOT_FOUND: 'Неверный email, Пользователь с такий Email ненайден',
  INVALID_PASSWORD: 'Пароль неверный',
  auth: 'Пожалуста войдите в систему'
}

export default function error(code) {
  return ERROR_CODE[code] ? ERROR_CODE[code] : 'Неизвестные ошибка'
}