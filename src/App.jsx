import React, { useEffect, useState } from "react";
import { Article } from "./components/Article/Article";
// import { Counter } from "./components/Counter/Counter";
import { Navbar } from "./components/Navbar/Navbar";
import { ThreeDots } from "react-loader-spinner"
import axios from "axios";

import "./styles/App.css";

// Componente em classe é uma cçasse que herda a classe Componet do React,
// e retorna HTML dentro do métado render.


// Componente funcional é uma função que retorna HTML

function App() {
  const [news, setNews] = useState([]);


  useEffect(() => {
    async function loadNews() {
      const response = await axios.get("https://api.spaceflightnewsapi.net/v4/articles")
      const newsData = response.data.results;

      setNews(newsData)
    }
    loadNews()
  }, [])
  // Métado responsável por renderizar o conteúdo do HTML do nosso componente.
  return (
    <>

      {/* <Counter /> */}
      <Navbar />
      <section id="articles">
        {news.length === 0 ? (
          <ThreeDots
            height="80"
            width="80"
            radius="9"
            color="white"
            ariaLabel="loading"
            wrapperStyle={{ justifyContent: "center", display: "flex" }}
            visible={true}
          />

        ) : news.map((article) => {
          return (
            <Article
              key={article.id}
              title={article.title}
              provider={article.news_site}
              description={article.summary}
              thumbnail={article.image_url}
            />
          )
        })}
      </section>

    </>
  );

}
export default App;
