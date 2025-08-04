import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Instagram, MessageCircle, Clock } from 'lucide-react';
import { studioInfo } from '../data/mock';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Logo & Description */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="text-2xl font-bold bg-gradient-to-r from-rose-400 to-pink-500 bg-clip-text text-transparent">
                AURORA
              </div>
              <div className="text-sm text-gray-400 font-light">STUDIO</div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              {studioInfo.description}
            </p>
            <div className="flex space-x-4">
              <a 
                href={`https://instagram.com/${studioInfo.socialMedia.instagram.replace('@', '')}`}
                className="text-gray-400 hover:text-rose-400 transition-colors duration-200"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a 
                href={`https://t.me/${studioInfo.socialMedia.telegram.replace('@', '')}`}
                className="text-gray-400 hover:text-rose-400 transition-colors duration-200"
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Навигация</h3>
            <ul className="space-y-2">
              <li><Link to="/about" className="text-gray-400 hover:text-white transition-colors duration-200 text-sm">О нас</Link></li>
              <li><Link to="/services" className="text-gray-400 hover:text-white transition-colors duration-200 text-sm">Услуги</Link></li>
              <li><Link to="/portfolio" className="text-gray-400 hover:text-white transition-colors duration-200 text-sm">Портфолио</Link></li>
              <li><Link to="/contact" className="text-gray-400 hover:text-white transition-colors duration-200 text-sm">Контакты</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Услуги</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>Свадебный макияж</li>
              <li>Вечерний макияж</li>
              <li>Дневной макияж</li>
              <li>Свадебные прически</li>
              <li>Вечерние укладки</li>
              <li>Стилистика образа</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Контакты</h3>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <MapPin className="h-4 w-4 mt-0.5 text-rose-400 flex-shrink-0" />
                <span className="text-sm text-gray-400">{studioInfo.address}</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-4 w-4 text-rose-400 flex-shrink-0" />
                <a href={`tel:${studioInfo.phone}`} className="text-sm text-gray-400 hover:text-white transition-colors duration-200">
                  {studioInfo.phone}
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-4 w-4 text-rose-400 flex-shrink-0" />
                <a href={`mailto:${studioInfo.email}`} className="text-sm text-gray-400 hover:text-white transition-colors duration-200">
                  {studioInfo.email}
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <Clock className="h-4 w-4 text-rose-400 flex-shrink-0" />
                <span className="text-sm text-gray-400">{studioInfo.workingHours}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-sm text-gray-400">
            © 2024 {studioInfo.name}. Все права защищены.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;