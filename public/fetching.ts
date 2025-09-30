const button = document.querySelector('.btn') as HTMLButtonElement
const API_URL: string = "http://localhost:3000"
const endpoint: string = "/movies"

async function fetchData<T>(endpoint: string): Promise<T | null> {
  try {
    const res = await fetch(`${API_URL}${endpoint}`, { method: "GET" });

    if (!res.ok) {
      throw new Error(`Error fetching ${endpoint}: ${res.statusText}`);
    }

    const data: T = await res.json();
    return data;
  } catch (e: unknown) {
    if (e instanceof Error) {
      console.error(e.message);
    } else {
      console.error("Unexpected error", e);
    }
    return null; 
  }
}

button.addEventListener("click", async () => {
  const movies = await fetchData(endpoint);

  if (movies) {
    console.log("Películas:", movies);
  } else {
    alert("No se pudieron obtener películas 😢");
  }
});


