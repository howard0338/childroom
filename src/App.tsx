import React from 'react';
import { motion } from 'motion/react';
import { 
  Shield, 
  Heart, 
  Users, 
  MessageCircle, 
  Calendar, 
  MapPin, 
  Phone, 
  Clock, 
  CheckCircle,
  Star,
  Menu,
  X
} from 'lucide-react';

// --- Components ---

const Navbar = () => {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-stone-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div className="flex-shrink-0 flex items-center gap-2">
            <div className="w-10 h-10 bg-sunny-yellow rounded-full flex items-center justify-center text-white font-bold text-xl">
              S
            </div>
            <span className="font-bold text-xl tracking-tight text-warm-orange">Sunny Kids</span>
          </div>
          
          <div className="hidden md:flex space-x-8 items-center">
            <a href="#features" className="text-gray-600 hover:text-warm-orange transition-colors font-medium">核心價值</a>
            <a href="#visiting" className="text-gray-600 hover:text-warm-orange transition-colors font-medium">預約參觀</a>
            <a href="#pricing" className="text-gray-600 hover:text-warm-orange transition-colors font-medium">收費標準</a>
            <a href="#gallery" className="text-gray-600 hover:text-warm-orange transition-colors font-medium">校園生活</a>
            <button className="bg-warm-orange text-white px-6 py-2.5 rounded-full font-bold shadow-md hover:bg-orange-500 transition-all transform hover:scale-105">
              預約參觀
            </button>
          </div>

          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-600 p-2">
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-white border-b border-stone-100 absolute w-full"
        >
          <div className="px-4 pt-2 pb-6 space-y-2">
            <a href="#features" className="block px-3 py-2 text-gray-600 font-medium" onClick={() => setIsOpen(false)}>核心價值</a>
            <a href="#visiting" className="block px-3 py-2 text-gray-600 font-medium" onClick={() => setIsOpen(false)}>預約參觀</a>
            <a href="#pricing" className="block px-3 py-2 text-gray-600 font-medium" onClick={() => setIsOpen(false)}>收費標準</a>
            <a href="#gallery" className="block px-3 py-2 text-gray-600 font-medium" onClick={() => setIsOpen(false)}>校園生活</a>
            <div className="pt-4">
              <button className="w-full bg-warm-orange text-white px-6 py-3 rounded-xl font-bold shadow-sm">
                預約參觀
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative pt-10 pb-20 lg:pt-20 lg:pb-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left"
          >
            <span className="inline-block py-1 px-3 rounded-full bg-sunny-yellow/20 text-warm-orange font-bold text-sm mb-6">
              ☀️ 充滿愛與陽光的成長天地
            </span>
            <h1 className="text-4xl lg:text-6xl font-bold leading-tight mb-6 text-text-main">
              在陽光下成長，<br/>
              給孩子第二個<br/>
              <span className="text-warm-orange relative inline-block">
                充滿愛與安全的家
                <svg className="absolute w-full h-3 -bottom-1 left-0 text-sunny-yellow -z-10" viewBox="0 0 100 10" preserveAspectRatio="none">
                  <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="8" fill="none" />
                </svg>
              </span>
            </h1>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed max-w-lg mx-auto lg:mx-0">
              我們重視每一個孩子的獨特性，提供最安全的環境與最溫暖的陪伴，讓孩子在自然中探索，在快樂中學習。
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button className="bg-warm-orange text-white px-8 py-4 rounded-full font-bold text-lg shadow-lg hover:bg-orange-500 transition-all transform hover:-translate-y-1 flex items-center justify-center gap-2">
                <Calendar size={20} />
                預約參觀校園
              </button>
              <button className="bg-white text-gray-600 border-2 border-gray-100 px-8 py-4 rounded-full font-bold text-lg hover:border-sky-blue hover:text-sky-blue transition-all flex items-center justify-center gap-2">
                <MessageCircle size={20} />
                線上諮詢
              </button>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-sunny-yellow rounded-full opacity-20 blur-2xl"></div>
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-sky-blue rounded-full opacity-20 blur-2xl"></div>
            <img 
              src="https://picsum.photos/seed/kids_sunny/800/600" 
              alt="Happy kids in sunlight" 
              className="rounded-[2rem] shadow-2xl w-full object-cover h-[400px] lg:h-[500px] relative z-10 border-4 border-white"
              referrerPolicy="no-referrer"
            />
            
            {/* Floating Badge */}
            <motion.div 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="absolute -bottom-6 -left-6 lg:bottom-10 lg:-left-10 bg-white p-4 rounded-2xl shadow-xl flex items-center gap-3 z-20 max-w-[200px]"
            >
              <div className="bg-mint-green/20 p-2 rounded-full text-mint-green">
                <Shield size={24} />
              </div>
              <div>
                <p className="font-bold text-sm text-gray-800">安全認證</p>
                <p className="text-xs text-gray-500">政府評鑑優良</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Features = () => {
  const features = [
    {
      icon: <Shield className="w-8 h-8 text-sky-blue" />,
      title: "環境安全",
      desc: "全園圓角防撞工程，24H 監視連線，給孩子最安心的探索空間。",
      color: "bg-sky-50"
    },
    {
      icon: <Heart className="w-8 h-8 text-warm-orange" />,
      title: "健康防護",
      desc: "每日固定消毒，嚴格入園體溫把關，醫療級空氣清淨系統。",
      color: "bg-orange-50"
    },
    {
      icon: <Users className="w-8 h-8 text-mint-green" />,
      title: "師資比例",
      desc: "優於法規的師生比 1:6，確保每個孩子都能被溫柔看見。",
      color: "bg-green-50"
    },
    {
      icon: <MessageCircle className="w-8 h-8 text-sunny-yellow" />,
      title: "透明溝通",
      desc: "專屬 App 紀錄孩子每日生活與飲食，家長隨時掌握寶貝動態。",
      color: "bg-yellow-50"
    }
  ];

  return (
    <section id="features" className="py-20 bg-white rounded-t-[3rem] -mt-10 relative z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">四大核心保障</h2>
          <p className="text-gray-500 max-w-2xl mx-auto">我們深知安全感是成長的基石，因此在每一個細節上都為孩子築起守護網。</p>
        </motion.div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className={`p-8 rounded-3xl ${feature.color} border border-transparent hover:border-gray-100 transition-all`}
            >
              <div className="bg-white w-16 h-16 rounded-2xl flex items-center justify-center shadow-sm mb-6">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-800">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed text-sm">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const VisitingHours = () => {
  return (
    <section id="visiting" className="py-20 bg-off-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-white rounded-[2.5rem] shadow-xl overflow-hidden border border-stone-100"
        >
          <div className="grid lg:grid-cols-2">
            <div className="p-10 lg:p-16 flex flex-col justify-center">
              <span className="text-sky-blue font-bold tracking-wider text-sm mb-2">VISITING HOURS</span>
              <h2 className="text-3xl lg:text-4xl font-bold mb-6">透明化經營，歡迎預約參觀</h2>
              <p className="text-gray-600 mb-8">為了不干擾孩子的午休與學習，我們設有專屬的參觀時段，讓您能專心了解校園環境。</p>
              
              <div className="space-y-6 mb-10">
                <div className="flex items-start gap-4">
                  <div className="bg-sky-100 p-3 rounded-xl text-sky-600">
                    <Clock size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg text-gray-800">平日例行預約</h4>
                    <p className="text-gray-500">週一至週五 09:30 - 11:00</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="bg-warm-orange/20 p-3 rounded-xl text-warm-orange">
                    <Star size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg text-gray-800">週末體驗日</h4>
                    <p className="text-gray-500">每月第一個週六開放 (需提前預約)</p>
                  </div>
                </div>
              </div>

              <button className="w-full sm:w-auto bg-sky-blue text-white px-8 py-4 rounded-xl font-bold shadow-lg hover:bg-sky-400 transition-colors flex items-center justify-center gap-2">
                <Calendar size={20} />
                立即線上預約時段
              </button>
            </div>
            <div className="relative h-64 lg:h-auto">
              <img 
                src="https://picsum.photos/seed/classroom/800/800" 
                alt="Bright classroom" 
                className="absolute inset-0 w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent lg:from-white/0"></div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const Pricing = () => {
  const plans = [
    {
      title: "小班 (3-4歲)",
      price: "12,500",
      features: ["生活自理引導", "感官探索課程", "基礎體能活動", "每日健康餐點"],
      color: "border-mint-green",
      bg: "bg-mint-green",
      text: "text-mint-green"
    },
    {
      title: "中班 (4-5歲)",
      price: "11,500",
      features: ["人際社交發展", "主題式教學", "藝術創作啟發", "科學實驗遊戲"],
      color: "border-sunny-yellow",
      bg: "bg-sunny-yellow",
      text: "text-sunny-yellow",
      popular: true
    },
    {
      title: "大班 (5-6歲)",
      price: "11,500",
      features: ["幼小銜接準備", "專題探究學習", "進階體能挑戰", "情緒教育課程"],
      color: "border-sky-blue",
      bg: "bg-sky-blue",
      text: "text-sky-blue"
    }
  ];

  return (
    <section id="pricing" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">透明公開的收費標準</h2>
          <p className="text-gray-500">無隱藏費用，讓家長安心規劃教育預算</p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div 
              key={index} 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`relative bg-white rounded-3xl p-8 border-2 ${plan.color} shadow-lg flex flex-col ${plan.popular ? 'transform md:-translate-y-4 md:shadow-xl' : ''}`}
            >
              {plan.popular && (
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-sunny-yellow text-white px-4 py-1 rounded-full text-sm font-bold shadow-sm">
                  最受歡迎
                </div>
              )}
              <h3 className="text-2xl font-bold text-gray-800 mb-2">{plan.title}</h3>
              <div className="mb-6">
                <span className="text-sm text-gray-400">月費 NT$</span>
                <span className={`text-4xl font-bold ${plan.text} mx-1`}>{plan.price}</span>
                <span className="text-sm text-gray-400">/月</span>
              </div>
              
              <div className="space-y-4 mb-8 flex-grow">
                {plan.features.map((feature, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <CheckCircle size={18} className={`${plan.text}`} />
                    <span className="text-gray-600 text-sm">{feature}</span>
                  </div>
                ))}
              </div>

              <div className="pt-6 border-t border-gray-100">
                <div className="flex justify-between text-sm text-gray-500 mb-2">
                  <span>註冊費 (每學期)</span>
                  <span className="font-bold">NT$ 18,000</span>
                </div>
                <div className="flex justify-between text-sm text-gray-500 mb-6">
                  <span>代辦費 (含教材)</span>
                  <span className="font-bold">NT$ 3,500</span>
                </div>
                <button className={`w-full py-3 rounded-xl font-bold text-white ${plan.bg} hover:opacity-90 transition-opacity`}>
                  了解詳情
                </button>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-12 text-center">
          <span className="inline-flex items-center gap-2 bg-stone-100 px-4 py-2 rounded-lg text-gray-600 text-sm">
            <Shield size={16} />
            本園符合政府準公共化補助資格，歡迎來電洽詢補助金額
          </span>
        </div>
      </div>
    </section>
  );
};

const Gallery = () => {
  return (
    <section id="gallery" className="py-20 bg-off-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">校園生活剪影</h2>
            <p className="text-gray-500">充滿陽光與歡笑的每一天</p>
          </motion.div>
          <div className="hidden md:flex gap-2">
            <button className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-white transition-colors">←</button>
            <button className="w-10 h-10 rounded-full bg-warm-orange text-white flex items-center justify-center shadow-md">→</button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 h-[500px] md:h-[400px]">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-2 relative group overflow-hidden rounded-3xl h-full"
          >
            <img 
              src="https://picsum.photos/seed/library/800/600" 
              alt="Library" 
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-8">
              <p className="text-white font-bold text-xl">陽光圖書室</p>
            </div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="relative group overflow-hidden rounded-3xl h-64 md:h-full"
          >
            <img 
              src="https://picsum.photos/seed/playground/400/600" 
              alt="Playground" 
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
              <p className="text-white font-bold">戶外草皮</p>
            </div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="relative group overflow-hidden rounded-3xl h-64 md:h-full"
          >
            <img 
              src="https://picsum.photos/seed/artclass/400/600" 
              alt="Art Class" 
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
              <p className="text-white font-bold">藝術創作</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-sky-50 rounded-[3rem] overflow-hidden shadow-sm"
        >
          <div className="grid lg:grid-cols-2">
            <div className="p-10 lg:p-16">
              <h2 className="text-3xl font-bold mb-6">與我們聯繫</h2>
              <p className="text-gray-600 mb-8">歡迎留下您的聯絡資訊，我們將有專人主動與您聯繫，安排參觀事宜。</p>
              
              <form className="space-y-4">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">家長姓名</label>
                  <input type="text" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-sky-200 focus:border-sky-300 outline-none transition-all" placeholder="請輸入您的姓名" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">聯絡電話</label>
                  <input type="tel" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-sky-200 focus:border-sky-300 outline-none transition-all" placeholder="09xx-xxx-xxx" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">孩子年齡</label>
                  <select className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-sky-200 focus:border-sky-300 outline-none transition-all bg-white">
                    <option>2-3歲 (幼幼班)</option>
                    <option>3-4歲 (小班)</option>
                    <option>4-5歲 (中班)</option>
                    <option>5-6歲 (大班)</option>
                  </select>
                </div>
                <button className="w-full bg-warm-orange text-white font-bold py-4 rounded-xl shadow-md hover:bg-orange-500 transition-colors mt-4">
                  送出諮詢
                </button>
              </form>
            </div>
            <div className="bg-gray-200 relative min-h-[400px]">
              {/* Google Maps Placeholder */}
              <div className="absolute inset-0 flex items-center justify-center bg-gray-100">
                 <div className="text-center">
                   <MapPin size={48} className="mx-auto text-gray-400 mb-2" />
                   <p className="text-gray-500 font-medium">Google Maps 嵌入位置</p>
                   <p className="text-sm text-gray-400">台北市大安區陽光路123號</p>
                 </div>
              </div>
              <div className="absolute bottom-8 left-8 right-8 bg-white/90 backdrop-blur-sm p-6 rounded-2xl shadow-lg">
                <div className="flex items-center gap-4 mb-4">
                  <div className="bg-green-100 p-2 rounded-full text-green-600">
                    <Phone size={20} />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">聯絡電話</p>
                    <p className="font-bold text-gray-800">02-2345-6789</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="bg-green-500 p-2 rounded-full text-white">
                    <MessageCircle size={20} />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">LINE 官方帳號</p>
                    <p className="font-bold text-gray-800">@sunnykids</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-text-main text-white py-12 rounded-t-[2rem] mt-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-sunny-yellow rounded-full flex items-center justify-center text-text-main font-bold">S</div>
              <span className="font-bold text-xl">Sunny Kids</span>
            </div>
            <p className="text-gray-400 max-w-sm leading-relaxed">
              給孩子第二個充滿愛與安全的家。我們致力於創造一個讓孩子能自在探索、快樂成長的優質環境。
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-4 text-sunny-yellow">快速連結</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">關於我們</a></li>
              <li><a href="#" className="hover:text-white transition-colors">教學理念</a></li>
              <li><a href="#" className="hover:text-white transition-colors">師資介紹</a></li>
              <li><a href="#" className="hover:text-white transition-colors">預約參觀</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4 text-sunny-yellow">相關資訊</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">隱私權政策</a></li>
              <li><a href="#" className="hover:text-white transition-colors">入學須知</a></li>
              <li><a href="#" className="hover:text-white transition-colors">人才招募</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <p>© 2024 Sunny Kids Kindergarten. All rights reserved.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <span>政府立案字號：北市教幼字第123456號</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen font-sans selection:bg-sunny-yellow selection:text-text-main">
      <Navbar />
      <main>
        <Hero />
        <Features />
        <VisitingHours />
        <Pricing />
        <Gallery />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
