const BASE_URL = "https://webfinalapi.mobydev.kz/";

async function fetchAndRenderNews() {
    try {
        const response = await fetch("https://webfinalapi.mobydev.kz/news");
        if (!response.ok ) throw new Error(`Ошибка HTTP : ${response.status}`);

        const newsArray = await response.json();
        document.querySelector('.news-grid').innerHTML = newsArray.map(news =>`
          
        <article class="categories-card">
            <div class="card1">
                <h4 class="categories-title">${categories.title}</h4>

                <div class="categories-card__actions">
                    <a href="./edit-news.html?id=${categories.id}" class="categories-button1">
                        Редактировать
                    </a>
    
                    <button type="button" 
                            class="btn btn-danger btn-custom" 
                            onclick="deleteNews (1)"
                    >
                        Удалить
                    </button>
                </div>
            </div>
            
        </article>`).join('');
    } catch (error){
        console-error('Ошибка при получении новостей: ',error);

    }

}

document.addEventListener('DOMContentLoaded',fetchAndRenderNews);