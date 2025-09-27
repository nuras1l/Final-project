const BASE_URL = "https://webfinalapi.mobydev.kz/";

async function fetchAndRenderNews() {
    try {
        const response = await fetch("https://webfinalapi.mobydev.kz/news");
        if (!response.ok ) throw new Error(`Ошибка HTTP : ${response.status}`);

        const newsArray = await response.json();
        document.querySelector('.news-grid').innerHTML = newsArray.map(news =>`
          
            <article class="news-card">
                    <img class="news-card__image" src="${BASE_URL}${news.thumbnail.startsWith('/') ? '' : '/'}${news.thumbnail}"
                        alt="Пенсионные отчисления казахстанцев: Минтруда упразднит один из видов госуслуг">

                <div class="news-card__content">
                    <a class="news-card__link" href="./detail-news.html?id=${news.id}">
                        <h2 class="news-card__title">
                        ${news.title}
                        </h2>

                        <p class="news-card__atributes">
                        ${news.creatadAt} г. •${news.category.name}
                        </p>
                    </a>

                    <div>
                        <div class="news-card__author">
                            <div class="user">
                                <img class="user__avatar" src="https://i.pravatar.cc/150?u=admin@admin.com" alt="Аватар">
                                
                                <p class="user__name">
                                ${news.author.name || "no name"}
                                </p>
                            </div>
                        </div>

                        <div class="news-card__actions">
                            <a href="./edit-news.html?id=${news.id}" class="button1">
                                Редактировать
                            </a>

                            <button type="button" 
                                    class="button2" 
                                    onclick="deleteNews (${news.id})"
                            >
                                Удалить
                            </button>
                        </div>

                    </div>
                </div>

            </article>`).join('');
    } catch (error){
        console-error('Ошибка при получении новостей: ',error);

    }

}

document.addEventListener('DOMContentLoaded',fetchAndRenderNews);