export const fetchdata = async (endPoint) => {
    try {
      const response = await fetch(
        //Para usar await necesitamos usar async en la funcion flecha
        //Pedir los usuarios
        `https://jsonplaceholder.typicode.com/${endPoint}`
      );
      const data = await response.json(); //Convertimos a JSON
      console.log(data);
      return {
        data,
         isLoading : false
      }
    } catch (error) {
      console.error(error);
    }
  };