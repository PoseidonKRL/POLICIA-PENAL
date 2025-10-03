import React, { useState, useRef, useEffect } from 'react';
import { WEEKLY_PLAN } from './constants';
import { Day } from './types';
import DayCard from './components/DayCard';
import SuccessAnimation from './components/SuccessAnimation';

const App: React.FC = () => {
  const [weeklyPlan, setWeeklyPlan] = useState<Day[]>(() => {
    try {
      const savedPlan = localStorage.getItem('policiaPenalPlan');
      return savedPlan ? JSON.parse(savedPlan) : WEEKLY_PLAN;
    } catch (error) {
      console.error("Failed to parse saved plan, using default.", error);
      return WEEKLY_PLAN;
    }
  });
  
  const [toastMessage, setToastMessage] = useState<string>('');
  const [showSuccessAnimation, setShowSuccessAnimation] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    localStorage.setItem('policiaPenalPlan', JSON.stringify(weeklyPlan));
  }, [weeklyPlan]);

  useEffect(() => {
    if (toastMessage) {
      const timer = setTimeout(() => {
        setToastMessage('');
      }, 3000); // Toast disappears after 3 seconds
      return () => clearTimeout(timer);
    }
  }, [toastMessage]);

  const handleToggleTask = (dayId: string, taskId: number) => {
    setWeeklyPlan(currentPlan =>
      currentPlan.map(day => {
        if (day.id === dayId) {
          return {
            ...day,
            tasks: day.tasks.map(task => {
              if (task.id === taskId) {
                return { ...task, completed: !task.completed };
              }
              return task;
            }),
          };
        }
        return day;
      })
    );
  };

  const handleResetDay = (dayId: string) => {
    const dayToReset = weeklyPlan.find(d => d.id === dayId);
    if (!dayToReset) return;
    
    setWeeklyPlan(currentPlan =>
      currentPlan.map(day => {
        if (day.id === dayId) {
          return {
            ...day,
            tasks: day.tasks.map(task => ({ ...task, completed: false })),
          };
        }
        return day;
      })
    );
    setToastMessage(`Tarefas de ${dayToReset.dayName} foram resetadas!`);
  };
  
  const handleCompleteDay = (dayId: string) => {
    setWeeklyPlan(currentPlan =>
      currentPlan.map(day => {
        if (day.id === dayId) {
          return {
            ...day,
            tasks: day.tasks.map(task => ({ ...task, completed: true })),
          };
        }
        return day;
      })
    );

    setShowSuccessAnimation(true);
    setTimeout(() => {
      setShowSuccessAnimation(false);
    }, 3000); // Animation lasts for 3 seconds
  };

  const handleUpdateGoal = (dayId: string, newGoal: string) => {
    setWeeklyPlan(currentPlan =>
      currentPlan.map(day => {
        if (day.id === dayId) {
          return { ...day, goal: newGoal };
        }
        return day;
      })
    );
  };
  
  const handleUpdateTaskNote = (dayId: string, taskId: number, newNote: string) => {
    setWeeklyPlan(currentPlan =>
      currentPlan.map(day => {
        if (day.id === dayId) {
          return {
            ...day,
            tasks: day.tasks.map(task => {
              if (task.id === taskId) {
                return { ...task, note: newNote };
              }
              return task;
            }),
          };
        }
        return day;
      })
    );
  };

  const totalTasks = weeklyPlan.reduce((acc, day) => acc + day.tasks.length, 0);
  const completedTasks = weeklyPlan.reduce((acc, day) => acc + day.tasks.filter(t => t.completed).length, 0);
  const overallProgress = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  const handleNavClick = (event: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    event.preventDefault();
    const element = document.getElementById(targetId);
    const header = headerRef.current;

    if (element && header) {
      const headerHeight = header.offsetHeight;
      const elementPosition = element.getBoundingClientRect().top;
      
      const offsetPosition = elementPosition + window.scrollY - headerHeight;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const getDayProgressStyle = (day: Day) => {
    const completed = day.tasks.filter(t => t.completed).length;
    const total = day.tasks.length;
    const progress = total > 0 ? (completed / total) * 100 : 0;

    if (progress === 100) {
      return { backgroundColor: 'rgba(202, 138, 4, 0.7)' }; // Solid gold for 100%
    }
    if (progress > 0) {
      const colorInProgress = 'rgba(202, 138, 4, 0.7)'; // Gold for in-progress
      const colorDefault = 'transparent'; 
      return {
        backgroundImage: `linear-gradient(to right, ${colorInProgress} ${progress}%, ${colorDefault} ${progress}%)`,
      };
    }
    return {};
  };

  const NavLinks = ({ isMobile = false }) => (
    <ul className={isMobile ? "flex justify-center flex-wrap gap-2 sm:gap-3" : "flex flex-col space-y-2"}>
      {weeklyPlan.map(day => (
        <li key={day.id}>
          <a
            href={`#${day.id}`}
            onClick={(e) => handleNavClick(e, day.id)}
            className={isMobile 
              ? "px-3 py-1.5 block bg-zinc-700/60 border border-zinc-600/80 text-zinc-200 rounded-full text-xs sm:text-sm font-semibold hover:border-zinc-500 transition-all duration-300" 
              : "block px-4 py-2.5 rounded-lg text-zinc-300 hover:bg-zinc-800 hover:text-amber-400 font-medium transition-colors duration-200"
            }
            style={getDayProgressStyle(day)}
          >
            {isMobile 
              ? day.dayName.split('-')[0].charAt(0).toUpperCase() + day.dayName.split('-')[0].slice(1).toLowerCase() 
              : day.dayName.split('-')[0]
            }
          </a>
        </li>
      ))}
    </ul>
  );

  return (
    <div className="min-h-screen bg-zinc-900 bg-gradient-to-br from-zinc-900 to-black">
      
      {/* --- Sidebar Navigation (Desktop) --- */}
      <aside className="hidden md:block fixed top-0 left-0 w-64 h-full bg-zinc-900/95 backdrop-blur-lg border-r border-zinc-800 p-6">
        <h1 className="text-2xl font-bold text-amber-400">
          Polícia Penal MG
        </h1>
        <p className="text-sm text-zinc-400 mt-1">Rota de Aprovação</p>
        <nav className="mt-10">
          <NavLinks />
        </nav>
      </aside>

      <div className="md:ml-64">
        {/* --- Header (Mobile Nav + Sticky Progress) --- */}
        <header ref={headerRef} className="text-center mb-10 sticky top-0 bg-zinc-900/80 backdrop-blur-lg py-6 z-10 border-b border-zinc-800">
          {/* Title for Mobile */}
          <div className="md:hidden">
            <h1 className="text-4xl sm:text-5xl font-extrabold text-amber-400 tracking-tight">
              Polícia Penal MG
            </h1>
            <p className="mt-3 max-w-2xl mx-auto text-lg text-zinc-400">
              Semana 1: Base e Legalidade
            </p>
          </div>

          <div className="mt-6 max-w-md mx-auto px-4 sm:px-0">
              <div className="w-full bg-zinc-700 rounded-full h-2.5">
                  <div 
                    className="bg-gradient-to-r from-amber-500 to-yellow-500 h-2.5 rounded-full transition-all duration-500" 
                    style={{ width: `${overallProgress}%` }}>
                  </div>
              </div>
              <p className="text-sm text-amber-300 mt-2">Progresso da semana: {overallProgress}%</p>
          </div>
          
          {/* Mobile Navigation */}
          <nav className="mt-8 md:hidden">
            <NavLinks isMobile />
          </nav>
        </header>

        <main className="max-w-4xl mx-auto pt-4 px-4 sm:px-6 lg:px-8">
          {weeklyPlan.map(day => (
            <DayCard 
              key={day.id} 
              day={day} 
              onToggleTask={handleToggleTask}
              onResetDay={handleResetDay}
              onCompleteDay={handleCompleteDay}
              onUpdateGoal={handleUpdateGoal}
              onUpdateTaskNote={handleUpdateTaskNote}
            />
          ))}
        </main>

        <footer className="text-center mt-12 mb-8 text-zinc-500 max-w-3xl mx-auto px-4">
          <p className="italic">"Com este template, você transforma o plano em ação visível."</p>
          <p className="mt-2 font-semibold">A chave é não deixar o checklist acumular. Cada marcação é um passo em direção à sua aprovação.</p>
          <p className="mt-4 text-sm">Comece agora mesmo, marcando as primeiras tarefas!</p>
        </footer>
      </div>

      {toastMessage && (
        <div 
          role="alert"
          aria-live="assertive"
          className="toast-animate fixed bottom-8 right-8 bg-green-600 text-white font-bold py-3 px-6 rounded-lg shadow-xl z-20"
        >
          {toastMessage}
        </div>
      )}
      
      {showSuccessAnimation && <SuccessAnimation />}
    </div>
  );
};

export default App;