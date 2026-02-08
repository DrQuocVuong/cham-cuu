
import React, { useState, useEffect, useMemo } from 'react';
import { Calendar, Clock, Activity, BookOpen, Info, Send, RefreshCw, ChevronRight, Moon, Sun, Search, Filter, X, Zap, History, Trash2, Save, AlertTriangle } from 'lucide-react';
import { getDayCanChi, getHourCanChi, isYangDay } from './utils/canchi';
import { 
  LING_GUI_STEM_MAP, 
  LING_GUI_BRANCH_MAP, 
  LING_GUI_POINTS, 
  STEMS, 
  BRANCHES, 
  MERIDIAN_POINTS, 
  ZIWU_GOVERNING_MERIDIANS, 
  ZIWU_OPENING_HOURS, 
  DU_POINTS_SEQUENCE 
} from './constants';
import { getClinicalExplanation } from './services/geminiService';
import { getLunarYearCanChi, getLunarMonthCanChi } from './utils/lunar';
import { CanChi, AcupuncturePoint, HistoryItem } from './types';

const App: React.FC = () => {
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [symptom, setSymptom] = useState<string>('');
  const [explanation, setExplanation] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [viewMode, setViewMode] = useState<'solar' | 'lunar'>('solar');
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [isHistoryOpen, setIsHistoryOpen] = useState<boolean>(false);
  const [history, setHistory] = useState<HistoryItem[]>([]);

  // Directory state
  const [searchQuery, setSearchQuery] = useState('');
  const [filterMeridian, setFilterMeridian] = useState('Tất cả');
  const [filterElement, setFilterElement] = useState('Tất cả');

  const dayCC = getDayCanChi(selectedDate);
  const hourCC = getHourCanChi(selectedDate, dayCC.stem);
  
  const lunarYear = getLunarYearCanChi(selectedDate.getFullYear());
  const lunarMonth = getLunarMonthCanChi(lunarYear.split(' ')[0], selectedDate.getMonth() + 1);

  // Load history from localStorage
  useEffect(() => {
    const savedHistory = localStorage.getItem('acupuncture_history');
    if (savedHistory) {
      try {
        setHistory(JSON.parse(savedHistory));
      } catch (e) {
        console.error("Failed to parse history", e);
      }
    }
  }, []);

  // Save history to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('acupuncture_history', JSON.stringify(history));
  }, [history]);

  const calcLingGui = () => {
    const sum = LING_GUI_STEM_MAP[dayCC.stem] + 
                LING_GUI_BRANCH_MAP[dayCC.branch] + 
                LING_GUI_STEM_MAP[hourCC.stem] + 
                LING_GUI_BRANCH_MAP[hourCC.branch];
    const divisor = isYangDay(dayCC.stem) ? 9 : 6;
    const remainder = sum % divisor;
    return LING_GUI_POINTS[remainder] || LING_GUI_POINTS[0];
  };

  /**
   * Enhanced Zi Wu Liu Zhu logic implementing "Nhất Tứ Nhị Ngũ Tam Linh" for Bế hours.
   */
  const getZiWuPointInfo = () => {
    const meridianName = ZIWU_GOVERNING_MERIDIANS[dayCC.stem];
    const openingBranch = ZIWU_OPENING_HOURS[dayCC.stem];
    
    const openingIdx = BRANCHES.indexOf(openingBranch);
    const currentIdx = BRANCHES.indexOf(hourCC.branch);
    
    const diff = (currentIdx - openingIdx + 12) % 12;
    
    const ruleMapping: Record<number, string> = {
      1: 'Tỉnh',
      2: 'Vinh',
      3: 'Du',
      4: 'Kinh',
      5: 'Hợp',
      0: 'Nạp/Nguyên'
    };

    if (diff % 2 === 0) {
      const cycleIdx = (diff / 2) + 1; // 1 to 6
      const type = ruleMapping[cycleIdx % 6];
      const meridianPoints = MERIDIAN_POINTS[meridianName] || [];
      const point = meridianPoints.find(p => p.type === (type === 'Nạp/Nguyên' ? 'Nguyên' : type)) || meridianPoints[0];
      
      return {
        text: `${point.name} (${meridianName} - ${type})`,
        isClosed: false
      };
    } else {
      const cycleIdx = Math.floor(diff / 2) + 1;
      const pointTypeIndex = [1, 4, 2, 5, 3, 0][(cycleIdx - 1) % 6];
      const type = ruleMapping[pointTypeIndex];
      const meridianPoints = MERIDIAN_POINTS[meridianName] || [];
      const point = meridianPoints.find(p => p.type === (type === 'Nạp/Nguyên' ? 'Nguyên' : type)) || meridianPoints[0];

      return {
        text: `${point.name} (${meridianName} - ${type}) [Pháp Nhất Tứ Nhị Ngũ Tam Linh]`,
        isClosed: true
      };
    }
  };

  const saveToHistory = () => {
    const ziWu = getZiWuPointInfo();
    const newItem: HistoryItem = {
      id: Math.random().toString(36).substr(2, 9),
      timestamp: Date.now(),
      date: selectedDate.toISOString(),
      symptom: symptom,
      dayCanChi: dayCC,
      hourCanChi: hourCC,
      ziWuPoint: ziWu.text,
      lingGuiPoint: calcLingGui()
    };
    setHistory([newItem, ...history]);
    setIsHistoryOpen(true);
  };

  const deleteHistoryItem = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setHistory(history.filter(item => item.id !== id));
  };

  const clearHistory = () => {
    if (window.confirm("Bạn có chắc chắn muốn xóa toàn bộ lịch sử?")) {
      setHistory([]);
    }
  };

  const loadFromHistory = (item: HistoryItem) => {
    setSelectedDate(new Date(item.date));
    setSymptom(item.symptom);
    setIsHistoryOpen(false);
  };

  const handleConsultAI = async () => {
    setLoading(true);
    const dateStr = `${dayCC.stem} ${dayCC.branch}, giờ ${hourCC.stem} ${hourCC.branch}. Tháng ${lunarMonth}, Năm ${lunarYear}`;
    const point = calcLingGui();
    const res = await getClinicalExplanation(point, dateStr, symptom);
    setExplanation(res || '');
    setLoading(false);
  };

  const allPoints = useMemo(() => {
    const points: AcupuncturePoint[] = [];
    Object.values(MERIDIAN_POINTS).forEach(meridianList => {
      points.push(...meridianList);
    });
    return points;
  }, []);

  const filteredPoints = useMemo(() => {
    return allPoints.filter(p => {
      const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            p.indication.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesMeridian = filterMeridian === 'Tất cả' || p.meridian === filterMeridian;
      const matchesElement = filterElement === 'Tất cả' || p.element === filterElement;
      return matchesSearch && matchesMeridian && matchesElement;
    });
  }, [allPoints, searchQuery, filterMeridian, filterElement]);

  const meridians = ['Tất cả', ...Object.keys(MERIDIAN_POINTS)];
  const elements = ['Tất cả', 'Kim', 'Mộc', 'Thủy', 'Hỏa', 'Thổ'];

  const ziWuResult = getZiWuPointInfo();

  return (
    <div className="min-h-screen bg-stone-50 pb-12 transition-colors duration-500">
      {/* Header */}
      <header className="bg-stone-900 text-stone-100 py-8 px-6 shadow-xl mb-8 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute -top-10 -left-10 w-40 h-40 border-4 border-amber-500 rounded-full"></div>
          <div className="absolute top-20 right-10 w-20 h-20 border-2 border-stone-100 rounded-full"></div>
        </div>
        <div className="max-w-4xl mx-auto flex items-center justify-between relative z-10">
          <div>
            <h1 className="text-3xl font-serif mb-2 tracking-tight">Tử Ngọ Lưu Chú</h1>
            <p className="text-stone-400 font-light italic">Hệ thống tính toán y pháp cổ truyền Đơn Ngọc Đường</p>
          </div>
          <div className="flex gap-4">
            <button 
              onClick={() => setIsHistoryOpen(true)}
              className="flex flex-col items-center gap-1 group"
            >
              <History className="w-8 h-8 text-stone-400 group-hover:text-amber-400 transition-colors" />
              <span className="text-[10px] uppercase font-bold tracking-tighter text-stone-500 group-hover:text-amber-200">Lịch sử</span>
            </button>
            <button 
              onClick={() => setIsModalOpen(true)}
              className="flex flex-col items-center gap-1 group"
            >
              <BookOpen className="w-10 h-10 text-amber-500 transition-transform group-hover:scale-110" />
              <span className="text-[10px] uppercase font-bold tracking-tighter text-amber-200">Tra cứu huyệt</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 space-y-8">
        {/* Input Section */}
        <section className="bg-white p-6 rounded-2xl shadow-sm border border-stone-200">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-serif text-stone-800 flex items-center gap-2">
              <Calendar className="w-5 h-5 text-amber-600" /> Thiết lập thời gian
            </h2>
            <div className="flex bg-stone-100 p-1 rounded-lg">
              <button 
                onClick={() => setViewMode('solar')}
                className={`flex items-center gap-2 px-4 py-1.5 rounded-md text-sm font-medium transition-all ${viewMode === 'solar' ? 'bg-white shadow-sm text-stone-900' : 'text-stone-500 hover:text-stone-700'}`}
              >
                <Sun className="w-4 h-4" /> Dương Lịch
              </button>
              <button 
                onClick={() => setViewMode('lunar')}
                className={`flex items-center gap-2 px-4 py-1.5 rounded-md text-sm font-medium transition-all ${viewMode === 'lunar' ? 'bg-white shadow-sm text-stone-900' : 'text-stone-500 hover:text-stone-700'}`}
              >
                <Moon className="w-4 h-4" /> Âm Lịch
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <label className="block text-xs uppercase tracking-widest font-bold text-stone-400 mb-2">
                  {viewMode === 'solar' ? 'Chọn ngày & giờ dương' : 'Chọn ngày & giờ'}
                </label>
                <input 
                  type="datetime-local" 
                  className="w-full p-3 bg-stone-50 border border-stone-200 rounded-xl focus:ring-2 focus:ring-amber-500 outline-none transition-all text-stone-800 font-medium"
                  value={selectedDate.toISOString().slice(0, 16)}
                  onChange={(e) => setSelectedDate(new Date(e.target.value))}
                />
              </div>
              
              <div className="p-4 bg-amber-50 rounded-xl border border-amber-100 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Moon className="w-5 h-5 text-amber-700" />
                  <div>
                    <div className="text-xs text-amber-600 font-bold uppercase tracking-tight">Thông tin Âm Lịch</div>
                    <div className="text-amber-900 font-serif">Năm {lunarYear} - Tháng {lunarMonth}</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative group">
              <label className="block text-xs uppercase tracking-widest font-bold text-stone-400 mb-2 flex justify-between">
                Triệu Chứng Lâm Sàng
                <button 
                  onClick={saveToHistory}
                  className="flex items-center gap-1 text-amber-600 hover:text-amber-700 transition-colors"
                >
                  <Save className="w-3 h-3" /> Lưu lịch sử
                </button>
              </label>
              <textarea 
                placeholder="Nhập triệu chứng để AI phân tích sâu hơn..."
                rows={4}
                className="w-full p-4 bg-stone-50 border border-stone-200 rounded-xl focus:ring-2 focus:ring-amber-500 outline-none transition-all resize-none text-stone-800 placeholder:text-stone-300"
                value={symptom}
                onChange={(e) => setSymptom(e.target.value)}
              />
            </div>
          </div>
        </section>

        {/* Can Chi Results */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-white p-4 rounded-2xl border border-stone-200 text-center shadow-sm">
            <span className="text-[10px] uppercase tracking-[0.2em] text-stone-400 font-bold mb-1 block">Năm</span>
            <div className="text-lg font-serif text-stone-800">{lunarYear}</div>
          </div>
          <div className="bg-white p-4 rounded-2xl border border-stone-200 text-center shadow-sm">
            <span className="text-[10px] uppercase tracking-[0.2em] text-stone-400 font-bold mb-1 block">Tháng</span>
            <div className="text-lg font-serif text-stone-800">{lunarMonth}</div>
          </div>
          <div className="bg-amber-900 p-4 rounded-2xl border border-amber-800 text-center shadow-md">
            <span className="text-[10px] uppercase tracking-[0.2em] text-amber-400/60 font-bold mb-1 block">Ngày</span>
            <div className="text-lg font-serif text-white">{dayCC.stem} {dayCC.branch}</div>
          </div>
          <div className="bg-amber-500 p-4 rounded-2xl border border-amber-600 text-center shadow-md">
            <span className="text-[10px] uppercase tracking-[0.2em] text-white/80 font-bold mb-1 block">Giờ</span>
            <div className="text-lg font-serif text-amber-900">{hourCC.stem} {hourCC.branch}</div>
          </div>
        </div>

        {/* Core Calculation Results */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white p-8 rounded-3xl border border-stone-200 shadow-sm relative overflow-hidden group hover:border-amber-200 transition-colors">
            <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
              <Clock className="w-24 h-24 text-stone-900" />
            </div>
            <h3 className="text-xl font-serif mb-6 flex items-center gap-3 text-stone-800">
              <Clock className="w-6 h-6 text-amber-600" /> Tử Ngọ Lưu Chú
            </h3>
            <div className="space-y-4 relative z-10">
              <div className="flex justify-between items-center border-b border-stone-100 pb-3">
                <span className="text-stone-500 text-sm">Trực Nhật Huyệt:</span>
                <span className={`font-semibold ${ziWuResult.isClosed ? 'text-amber-600' : 'text-stone-800'}`}>
                  {ziWuResult.text}
                </span>
              </div>
              <div className="flex justify-between items-center border-b border-stone-100 pb-3">
                <span className="text-stone-500 text-sm">Kinh Trực Nhật:</span>
                <span className="font-semibold text-stone-800">Kinh {ZIWU_GOVERNING_MERIDIANS[dayCC.stem]}</span>
              </div>
              <div className="p-4 bg-stone-50 rounded-xl text-xs text-stone-500 leading-relaxed italic">
                {ziWuResult.isClosed ? 
                  "Đang ở Giờ Bế. Sử dụng pháp 'Nhất Tứ Nhị Ngũ Tam Linh' để tìm huyệt thay thế tương ứng." : 
                  "Đang ở Giờ Khai. Khí huyết lưu thông mạnh mẽ tại huyệt vị này."}
              </div>
            </div>
          </div>

          <div className="bg-white p-8 rounded-3xl border border-stone-200 shadow-sm relative overflow-hidden group hover:border-emerald-200 transition-colors">
            <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
              <Activity className="w-24 h-24 text-stone-900" />
            </div>
            <h3 className="text-xl font-serif mb-6 flex items-center gap-3 text-stone-800">
              <Activity className="w-6 h-6 text-emerald-600" /> Linh Quy Bát Pháp
            </h3>
            <div className="space-y-4 relative z-10">
              <div className="flex justify-between items-center border-b border-stone-100 pb-3">
                <span className="text-stone-500 text-sm">Huyệt Khai (Mở):</span>
                <span className="font-bold text-lg text-emerald-700">{calcLingGui()}</span>
              </div>
              <div className="flex justify-between items-center border-b border-stone-100 pb-3">
                <span className="text-stone-500 text-sm">Huyệt Ứng:</span>
                <span className="font-semibold text-stone-800">
                  {calcLingGui().includes('Nội Quan') ? 'Công Tôn' : 
                   calcLingGui().includes('Chiếu Hải') ? 'Liệt Khuyết' : 
                   calcLingGui().includes('Ngoại Quan') ? 'Túc Lâm Khấp' : 'Hậu Khê'}
                </span>
              </div>
              <button 
                onClick={handleConsultAI}
                disabled={loading}
                className="w-full mt-4 flex items-center justify-center gap-2 py-3.5 px-6 bg-stone-900 text-white rounded-xl hover:bg-stone-800 transition-all active:scale-[0.98] disabled:opacity-50 shadow-lg shadow-stone-200"
              >
                {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4 text-amber-400" />}
                <span className="font-medium">Phân Tích AI Y Lý</span>
              </button>
            </div>
          </div>
        </div>

        {explanation && (
          <section className="bg-emerald-50 border border-emerald-100 p-8 rounded-3xl shadow-sm animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h4 className="text-lg font-serif mb-4 flex items-center gap-2 text-emerald-900">
              <Info className="w-5 h-5" /> Kết quả tư vấn từ AI
            </h4>
            <div className="prose prose-stone max-w-none text-emerald-800 leading-relaxed whitespace-pre-wrap">
              {explanation}
            </div>
          </section>
        )}
      </main>

      {/* Points Directory Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8">
          <div className="absolute inset-0 bg-stone-900/60 backdrop-blur-md" onClick={() => setIsModalOpen(false)}></div>
          
          <div className="relative w-full max-w-5xl h-[90vh] bg-stone-50 rounded-3xl shadow-2xl overflow-hidden flex flex-col border border-stone-200 animate-in zoom-in-95 duration-200">
            {/* Modal Header */}
            <div className="bg-stone-900 p-6 flex items-center justify-between text-white shrink-0">
              <div className="flex items-center gap-3">
                <BookOpen className="w-6 h-6 text-amber-500" />
                <h2 className="text-2xl font-serif">Danh Mục Huyệt Vị Chi Tiết</h2>
              </div>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="p-2 hover:bg-stone-800 rounded-full transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Filters Bar */}
            <div className="bg-white border-b border-stone-200 p-6 shrink-0">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
                  <input 
                    type="text"
                    placeholder="Tìm theo tên huyệt hoặc triệu chứng..."
                    className="w-full pl-10 pr-4 py-2 bg-stone-100 border-transparent rounded-lg focus:bg-white focus:ring-2 focus:ring-amber-500 transition-all text-sm outline-none"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                <div className="flex gap-4">
                  <div className="flex items-center gap-2">
                    <Filter className="w-4 h-4 text-stone-400" />
                    <select 
                      className="bg-stone-100 border-none rounded-lg py-2 px-3 text-sm focus:ring-2 focus:ring-amber-500 outline-none"
                      value={filterMeridian}
                      onChange={(e) => setFilterMeridian(e.target.value)}
                    >
                      {meridians.map(m => <option key={m} value={m}>{m}</option>)}
                    </select>
                  </div>
                  <div className="flex items-center gap-2">
                    <Zap className="w-4 h-4 text-stone-400" />
                    <select 
                      className="bg-stone-100 border-none rounded-lg py-2 px-3 text-sm focus:ring-2 focus:ring-amber-500 outline-none"
                      value={filterElement}
                      onChange={(e) => setFilterElement(e.target.value)}
                    >
                      {elements.map(el => <option key={el} value={el}>{el}</option>)}
                    </select>
                  </div>
                </div>
              </div>
            </div>

            {/* Points List */}
            <div className="flex-1 overflow-y-auto p-6 scroll-smooth">
              {filteredPoints.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredPoints.map((point, idx) => (
                    <div key={idx} className="bg-white border border-stone-200 p-5 rounded-2xl hover:shadow-md transition-shadow group flex flex-col h-full">
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <h4 className="text-lg font-serif text-stone-900 group-hover:text-amber-700 transition-colors">{point.name}</h4>
                          <p className="text-xs text-stone-400 font-medium uppercase tracking-tight">{point.meridian} • {point.type} huyệt</p>
                        </div>
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold text-white shadow-sm ${
                          point.element === 'Kim' ? 'bg-slate-400' :
                          point.element === 'Mộc' ? 'bg-emerald-500' :
                          point.element === 'Thủy' ? 'bg-blue-500' :
                          point.element === 'Hỏa' ? 'bg-red-500' : 'bg-amber-600'
                        }`}>
                          Hành {point.element}
                        </span>
                      </div>
                      <div className="space-y-3 flex-1">
                        <div className="flex gap-2">
                          <div className="mt-1 shrink-0"><Info className="w-3 h-3 text-stone-400" /></div>
                          <p className="text-xs text-stone-600 leading-relaxed"><strong>Vị trí:</strong> {point.location}</p>
                        </div>
                        <div className="flex gap-2">
                          <div className="mt-1 shrink-0"><Activity className="w-3 h-3 text-emerald-500" /></div>
                          <p className="text-xs text-stone-600 leading-relaxed"><strong>Chủ trị:</strong> {point.indication}</p>
                        </div>
                        {point.contraindication && (
                          <div className="flex gap-2 p-2 bg-red-50 rounded-lg border border-red-100">
                            <div className="mt-0.5 shrink-0"><AlertTriangle className="w-3 h-3 text-red-500" /></div>
                            <p className="text-[10px] text-red-700 leading-tight"><strong>Kiêng kỵ:</strong> {point.contraindication}</p>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-stone-400 space-y-4">
                  <Search className="w-16 h-16 opacity-20" />
                  <p className="font-serif italic">Không tìm thấy huyệt vị nào phù hợp...</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* History Drawer */}
      {isHistoryOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div className="absolute inset-0 bg-stone-900/40 backdrop-blur-sm" onClick={() => setIsHistoryOpen(false)}></div>
          <div className="relative w-full max-w-md h-full bg-white shadow-2xl flex flex-col animate-in slide-in-from-right duration-300">
            <div className="bg-stone-900 p-6 flex items-center justify-between text-white">
              <div className="flex items-center gap-3">
                <History className="w-6 h-6 text-amber-500" />
                <h2 className="text-xl font-serif">Lịch Sử Tính Toán</h2>
              </div>
              <button 
                onClick={() => setIsHistoryOpen(false)}
                className="p-2 hover:bg-stone-800 rounded-full transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {history.length > 0 ? (
                <>
                  <div className="flex justify-end">
                    <button 
                      onClick={clearHistory}
                      className="text-xs text-red-600 flex items-center gap-1 hover:underline font-bold uppercase tracking-tight"
                    >
                      <Trash2 className="w-3 h-3" /> Xóa tất cả
                    </button>
                  </div>
                  {history.map((item) => (
                    <div 
                      key={item.id} 
                      onClick={() => loadFromHistory(item)}
                      className="group p-4 bg-stone-50 border border-stone-200 rounded-2xl hover:border-amber-400 transition-all cursor-pointer relative"
                    >
                      <button 
                        onClick={(e) => deleteHistoryItem(item.id, e)}
                        className="absolute top-4 right-4 p-1 text-stone-300 hover:text-red-600 transition-colors opacity-0 group-hover:opacity-100"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                      
                      <div className="text-[10px] text-stone-400 font-bold mb-1 uppercase tracking-wider">
                        {new Date(item.timestamp).toLocaleString('vi-VN')}
                      </div>
                      
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-sm font-serif text-stone-800">Ngày {item.dayCanChi.stem} {item.dayCanChi.branch}</span>
                        <ChevronRight className="w-3 h-3 text-stone-300" />
                        <span className="text-sm font-serif text-stone-800">Giờ {item.hourCanChi.stem} {item.hourCanChi.branch}</span>
                      </div>
                      
                      {item.symptom && (
                        <p className="text-xs text-stone-500 italic mb-3 line-clamp-1">"{item.symptom}"</p>
                      )}
                      
                      <div className="grid grid-cols-2 gap-2">
                        <div className="text-[10px] bg-amber-100 text-amber-800 px-2 py-1 rounded border border-amber-200">
                          Zi Wu: <span className="font-bold">{item.ziWuPoint.split(' (')[0]}</span>
                        </div>
                        <div className="text-[10px] bg-emerald-100 text-emerald-800 px-2 py-1 rounded border border-emerald-200">
                          Ling Gui: <span className="font-bold">{item.lingGuiPoint.split(' (')[0]}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </>
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-stone-400 space-y-4">
                  <History className="w-16 h-16 opacity-20" />
                  <p className="font-serif italic text-center">Chưa có lịch sử lưu lại...</p>
                </div>
              )}
            </div>
            
            <div className="p-6 border-t border-stone-100 bg-stone-50">
              <p className="text-[10px] text-stone-400 text-center leading-relaxed">
                Lịch sử được lưu trữ cục bộ trên trình duyệt của bạn. Xóa cache trình duyệt sẽ làm mất dữ liệu này.
              </p>
            </div>
          </div>
        </div>
      )}

      <footer className="mt-12 text-center text-stone-400 text-xs pb-12">
        <div className="max-w-xs mx-auto border-t border-stone-200 pt-6 mb-2"></div>
        Dữ liệu dựa trên giáo trình Tử Ngọ Lưu Chú & Linh Quy Bát Pháp
      </footer>
    </div>
  );
};

export default App;
