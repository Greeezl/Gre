import React, { useState } from 'react';
import { Clock, Star, ArrowRight } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import { services } from '../data/mock';

const Services = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'Все услуги' },
    { id: 'makeup', name: 'Макияж' },
    { id: 'hair', name: 'Прически' }
  ];

  const filteredServices = selectedCategory === 'all' 
    ? services 
    : services.filter(service => service.category === selectedCategory);

  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-br from-rose-50 to-pink-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Наши услуги
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Полный спектр услуг для создания вашего идеального образа. 
              От повседневного макияжа до свадебных образов.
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
              >
                {category.name}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredServices.map((service) => (
              <Card key={service.id} className="group hover:shadow-xl transition-all duration-300 overflow-hidden">
                <div className="aspect-w-16 aspect-h-9 bg-gray-200">
                  <img 
                    src={service.image} 
                    alt={service.title}
                    className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <Badge 
                      variant="secondary" 
                      className={service.category === 'makeup' 
                        ? 'bg-rose-100 text-rose-700' 
                        : 'bg-violet-100 text-violet-700'
                      }
                    >
                      {service.category === 'makeup' ? 'Макияж' : 'Прически'}
                    </Badge>
                    <div className="flex items-center">
                      <Star className="h-4 w-4 text-yellow-400 fill-current" />
                      <span className="ml-1 text-sm text-gray-600">4.9</span>
                    </div>
                  </div>
                  
                  <h3 className="text-xl font-semibold mb-3 text-gray-900">{service.title}</h3>
                  <p className="text-gray-600 mb-4 text-sm leading-relaxed">{service.description}</p>
                  
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center text-gray-500 text-sm">
                      <Clock className="h-4 w-4 mr-1" />
                      {service.duration}
                    </div>
                    <div className="text-2xl font-bold text-rose-500">{service.price}</div>
                  </div>
                  
                  <Button 
                    className="w-full bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 text-white"
                    size="sm"
                  >
                    Записаться
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Special Offers */}
      <section className="py-20 bg-gradient-to-br from-rose-50 to-pink-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Специальные предложения</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Воспользуйтесь нашими выгодными пакетами услуг
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="relative overflow-hidden group hover:shadow-xl transition-all duration-300">
              <div className="absolute top-4 right-4 bg-rose-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                Экономия 20%
              </div>
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-4 text-gray-900">Свадебный пакет</h3>
                <p className="text-gray-600 mb-6">
                  Полный образ невесты: макияж + прическа + пробный день
                </p>
                <div className="space-y-2 mb-6">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Пробный макияж и прическа</span>
                    <span className="text-gray-900">6 000 ₽</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Макияж в день свадьбы</span>
                    <span className="text-gray-900">8 000 ₽</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Свадебная прическа</span>
                    <span className="text-gray-900">6 000 ₽</span>
                  </div>
                  <hr className="my-2" />
                  <div className="flex justify-between font-semibold">
                    <span>Итого со скидкой:</span>
                    <span className="text-2xl text-rose-500">16 000 ₽</span>
                  </div>
                  <div className="text-sm text-gray-500 line-through">20 000 ₽</div>
                </div>
                <Button className="w-full bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 text-white">
                  Выбрать пакет
                </Button>
              </CardContent>
            </Card>
            
            <Card className="relative overflow-hidden group hover:shadow-xl transition-all duration-300">
              <div className="absolute top-4 right-4 bg-violet-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                Экономия 15%
              </div>
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-4 text-gray-900">Вечерний образ</h3>
                <p className="text-gray-600 mb-6">
                  Полный образ для особого мероприятия: макияж + укладка
                </p>
                <div className="space-y-2 mb-6">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Вечерний макияж</span>
                    <span className="text-gray-900">5 000 ₽</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Вечерняя укладка</span>
                    <span className="text-gray-900">4 000 ₽</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Консультация стилиста</span>
                    <span className="text-gray-900">1 000 ₽</span>
                  </div>
                  <hr className="my-2" />
                  <div className="flex justify-between font-semibold">
                    <span>Итого со скидкой:</span>
                    <span className="text-2xl text-violet-500">8 500 ₽</span>
                  </div>
                  <div className="text-sm text-gray-500 line-through">10 000 ₽</div>
                </div>
                <Button className="w-full bg-gradient-to-r from-violet-500 to-purple-600 hover:from-violet-600 hover:to-purple-700 text-white">
                  Выбрать пакет
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Как мы работаем</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Простой и удобный процесс создания вашего идеального образа
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-rose-400 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-6 text-white text-2xl font-bold">
                1
              </div>
              <h3 className="text-xl font-semibold mb-4 text-gray-900">Консультация</h3>
              <p className="text-gray-600">Обсуждаем ваши пожелания и особенности</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-violet-400 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-6 text-white text-2xl font-bold">
                2
              </div>
              <h3 className="text-xl font-semibold mb-4 text-gray-900">Подбор образа</h3>
              <p className="text-gray-600">Создаем концепцию идеального образа</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-400 to-indigo-500 rounded-full flex items-center justify-center mx-auto mb-6 text-white text-2xl font-bold">
                3
              </div>
              <h3 className="text-xl font-semibold mb-4 text-gray-900">Воплощение</h3>
              <p className="text-gray-600">Профессионально выполняем все процедуры</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-pink-400 to-rose-500 rounded-full flex items-center justify-center mx-auto mb-6 text-white text-2xl font-bold">
                4
              </div>
              <h3 className="text-xl font-semibold mb-4 text-gray-900">Результат</h3>
              <p className="text-gray-600">Наслаждайтесь своим новым образом</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Services;