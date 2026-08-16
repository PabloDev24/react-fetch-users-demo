import { useFetchData } from "../hooks/useFetchData";

export const UserList = ({ endPoint }) => {
  //Llamar nuestro custom HOOK
  const { data, isLoaging } = useFetchData(endPoint);
  return (
    <>
      <ul>
        {isLoaging ? (
          <P>Cargando...</P>
        ) : endPoint == "users" ? (
          data.map((item) => <li key={item.id}> Nombre :{item.name} </li>)
        ) : (
          data.map((item) => <li key={item.id}> Cuerpo :{item.body} </li>)
        )}
      </ul>
    </>
  );
};
