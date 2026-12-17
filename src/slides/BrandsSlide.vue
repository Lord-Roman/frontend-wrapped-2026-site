<script setup lang="ts">
const pages = ['article', 'authors', 'reviews', 'seo-images', 'blog']
const brands = [
  { id: 'krediska', name: 'Кредиска', front: 'blog', alt: 'Главная страница блога' },
  { id: 'beriberu', name: 'БериБеру', front: 'reviews', alt: 'Отзывы клиентов' },
  { id: 'hurmacredit', name: 'Хурма Кредит', front: 'article', alt: 'Статья о том, как накопить на отпуск' },
  { id: 'davaka', name: 'Давака', front: 'authors', alt: 'Профиль автора блога' },
].map(brand => ({
  ...brand,
  stack: [...pages.filter(page => page !== brand.front), brand.front],
}))

const screenshots = import.meta.glob<string>('../assets/{krediska,beriberu,hurmacredit,davaka}/*.webp', {
  eager: true,
  import: 'default',
})
</script>

<template>
  <h1 class="slide-title">Всё это я сделал для <span class="lime">четырёх брендов</span></h1>
  <div class="brands">
    <figure v-for="brand in brands" :key="brand.id">
      <div class="stack">
        <img
          v-for="page in brand.stack"
          :key="page"
          :src="screenshots[`../assets/${brand.id}/${page}.webp`]"
          :alt="page === brand.front ? brand.alt : ''"
          width="425"
          height="800"
        />
      </div>
      <figcaption>{{ brand.name }}</figcaption>
    </figure>
  </div>
</template>

<style scoped>
.slide-title {
  font-size: 4.9cqw;
  text-align: center;
}

.brands {
  flex: 1;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  align-items: center;
}

figure {
  margin: 0;
  text-align: center;
}

.stack {
  display: grid;
  place-items: center;
}

.stack img {
  grid-area: 1 / 1;
  width: 14cqw;
  height: auto;
  border-radius: .8cqw;
  box-shadow: 0 6px 18px #09071180;
  transform-origin: right bottom;
  filter: brightness(.82);
}

.stack img:nth-child(1) { transform: rotate(-10deg); }
.stack img:nth-child(2) { transform: rotate(10deg); }
.stack img:nth-child(3) { transform: rotate(-5deg); }
.stack img:nth-child(4) { transform: rotate(5deg); }
.stack img:last-child {
  z-index: 1;
  filter: none;
}

figcaption {
  margin-top: 3.2cqw;
  font-size: 1.8cqw;
  font-weight: 700;
}

@media (max-width: 760px) {
  .slide-title {
    font-size: 8cqw;
    text-wrap: balance;
  }

  .brands {
    grid-template-columns: repeat(2, 1fr);
    row-gap: 24px;
    align-content: center;
  }

  .stack img {
    width: 27cqw;
    border-radius: 1.5cqw;
  }

  figcaption {
    margin-top: 6.5cqw;
    font-size: 4cqw;
  }
}
</style>
