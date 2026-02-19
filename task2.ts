// Написать функцию, которая отправляет запрос и выводит результат в консоль, в случае ошибки возвратить null
// Нужны только данные с completed === true
// Добавить логи по этапам
// Добавить искусственную задержку в две секунду
// https://jsonplaceholder.typicode.com/todos

const timer = (time: number) => {
  return new Promise((resolve) =>
    setTimeout(() => {
      resolve(1);
    }, time * 1000),
  );
};

type Todos = {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
}[];

const getTodos = async () => {
  console.log("Start fetch ...");
  await timer(2);
  const URL = "https://jsonplaceholder.typicode.com/todos";
  const data = await fetch(URL);
  if (data.ok) {
    console.log("Start getdata ...");
    await timer(3);
    const result: Todos = await data.json();
    return result.filter((value) => value.completed);
  }
  return null;
};

getTodos()
  .then((res) => {
    console.log(res);
  })
  .catch((err) => console.log(err));
