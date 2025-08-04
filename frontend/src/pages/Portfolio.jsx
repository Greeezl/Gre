import React, { useState } from 'react';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import { portfolioItems } from '../data/mock';

const Portfolio = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'Все работы' },
    { id: 'wedding', name: 'Свадебные' },
    { id: 'evening', name: 'Вечерние' },
    { id: 'business', name: 'Деловые' },
    { id: 'photoshoot', name: 'Фотосессии' },
    { id: 'prom', name: 'Выпускные' },
    { id: 'corporate', name: 'Корпоративные' }
  ];

  const filteredItems = selectedCategory === 'all' 
    ? portfolioItems 
    : portfolioItems.filter(item => item.category === selectedCategory);

  const getCategoryLabel = (category) => {
    const categoryMap = {
      wedding: 'Свадебный',
      evening: 'Вечерний',
      business: 'Деловой',
      photoshoot: 'Фотосессия',
      prom: 'Выпускной',
      corporate: 'Корпоративный'
    };
    return categoryMap[category] || category;
  };

  const getCategoryColor = (category) => {
    const colorMap = {
      wedding: 'bg-rose-100 text-rose-700',
      evening: 'bg-violet-100 text-violet-700',
      business: 'bg-blue-100 text-blue-700',
      photoshoot: 'bg-green-100 text-green-700',
      prom: 'bg-pink-100 text-pink-700',
      corporate: 'bg-gray-100 text-gray-700'
    };
    return colorMap[category] || 'bg-gray-100 text-gray-700';
  };

  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-br from-rose-50 to-pink-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Наши работы
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Каждая работа — это история красоты и индивидуальности. 
              Посмотрите на результаты нашего мастерства.
            </p>
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={selectedCategory === category.id ? "default" : "outline"}
                onClick={() => setSelectedCategory(category.id)}
                className={selectedCategory === category.id 
                  ? "bg-gradient-to-r from-rose-500 to-pink-600 text-white" 
                  : "border-rose-200 text-rose-600 hover:bg-rose-50"
                }
                size="sm"
              >
                {category.name}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredItems.map((item) => (
              <div key={item.id} className="group relative overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-all duration-300">
                <div className="aspect-w-4 aspect-h-5">
                  <img 
                    src={item.image} 
                    alt={item.title}
                    className="w-full h-96 object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                
                {/* Category Badge */}
                <div className="absolute top-4 left-4">
                  <Badge className={getCategoryColor(item.category)}>
                    {getCategoryLabel(item.category)}
                  </Badge>
                </div>
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                    <p className="text-sm text-gray-200 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          {filteredItems.length === 0 && (
            <div className="text-center py-16">
              <p className="text-xl text-gray-500">Работы этой категории скоро появятся</p>
            </div>
          )}
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-rose-500 mb-2">500+</div>
              <div className="text-gray-600">Выполненных работ</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-rose-500 mb-2">95%</div>
              <div className="text-gray-600">Довольных клиентов</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-rose-500 mb-2">150+</div>
              <div className="text-gray-600">Свадебных образов</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-rose-500 mb-2">6</div>
              <div className="text-gray-600">Лет опыта</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-gray-900 to-black text-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold mb-6">
            Хотите стать частью нашего портфолио?
          </h2>
          <p className="text-xl mb-8 text-gray-300">
            Запишитесь на консультацию и создайте свой уникальный образ
          </p>
          <Button 
            size="lg" 
            className="bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 text-white px-8 py-4 text-lg"
          >
            Записаться на консультацию
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Portfolio;