import { useEffect, useRef, useState } from 'react'

function getAutoThemeByTime() {
  const hour = new Date().getHours()
  return hour >= 7 && hour < 21 ? 'light' : 'dark'
}

function App() {
  const [storageEntries, setStorageEntries] = useState([])
  const [comments, setComments] = useState([])
  const [isLoadingComments, setIsLoadingComments] = useState(true)
  const [commentsError, setCommentsError] = useState('')
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [theme, setTheme] = useState(() => getAutoThemeByTime())
  const isManualThemeRef = useRef(false)

  const isDark = theme === 'dark'

  useEffect(() => {
    const systemInfo = {
      userAgent: navigator.userAgent,
      platform: navigator.platform,
      vendor: navigator.vendor,
      language: navigator.language,
      languages: navigator.languages ? navigator.languages.join(', ') : '',
      cookieEnabled: navigator.cookieEnabled,
      onLine: navigator.onLine,
      hardwareConcurrency: navigator.hardwareConcurrency || 'невідомо',
    }

    for (const [key, value] of Object.entries(systemInfo)) {
      localStorage.setItem(key, String(value))
    }

    const entries = []
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i)
      if (key !== null) {
        entries.push({ key, value: localStorage.getItem(key) ?? '' })
      }
    }
    setStorageEntries(entries)
  }, [])

  useEffect(() => {
    let isCancelled = false

    async function loadComments() {
      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/posts/8/comments')
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`)
        }
        const data = await response.json()
        if (!isCancelled) {
          setComments(data)
          setCommentsError('')
        }
      } catch (error) {
        if (!isCancelled) {
          setCommentsError('Не вдалося завантажити відгуки. Перевірте підключення до інтернету.')
          console.error('Помилка завантаження коментарів:', error)
        }
      } finally {
        if (!isCancelled) {
          setIsLoadingComments(false)
        }
      }
    }

    loadComments()

    return () => {
      isCancelled = true
    }
  }, [])

  useEffect(() => {
    const timerId = setTimeout(() => {
      setIsModalOpen(true)
    }, 60000)

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsModalOpen(false)
      }
    }

    window.openModal = () => setIsModalOpen(true)
    document.addEventListener('keydown', handleKeyDown)

    return () => {
      clearTimeout(timerId)
      document.removeEventListener('keydown', handleKeyDown)
      delete window.openModal
    }
  }, [])

  useEffect(() => {
    const intervalId = setInterval(() => {
      if (!isManualThemeRef.current) {
        setTheme(getAutoThemeByTime())
      }
    }, 60000)

    return () => clearInterval(intervalId)
  }, [])

  const handleToggleTheme = () => {
    isManualThemeRef.current = true
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
  }

  return (
    <div
      className={`min-h-screen flex flex-col font-sans leading-relaxed transition-colors duration-200 ${
        isDark ? 'bg-slate-950 text-gray-100' : 'bg-gray-100 text-gray-900'
      }`}
    >
      <header
        className={`flex flex-col items-center text-center gap-1 py-6 px-4 border-b-2 transition-colors duration-200 ${
          isDark
            ? 'bg-slate-900 border-blue-400'
            : 'bg-blue-50 border-blue-900'
        }`}
      >
        <h1 className="text-3xl font-bold tracking-wide">Богдан Демків</h1>
        <p className={isDark ? 'text-slate-300' : 'text-gray-700'}>
          Студент спеціальності «Кібербезпека»
        </p>
        <p>
          Email:{' '}
          <a
            href="mailto:bohdan.demkiv.kb.2024@lpnu.ua"
            className={`border-b ${
              isDark
                ? 'text-blue-300 border-blue-300 hover:text-blue-200 focus:outline focus:outline-blue-400'
                : 'text-blue-900 border-blue-900 hover:text-blue-950 focus:outline focus:outline-blue-900'
            }`}
          >
            bohdan.demkiv.kb.2024@lpnu.ua
          </a>
        </p>
        <button
          type="button"
          onClick={handleToggleTheme}
          className={`mt-2 px-3.5 py-1.5 text-sm border cursor-pointer transition-colors duration-200 ${
            isDark
              ? 'bg-blue-600 text-white border-blue-400 hover:bg-blue-700'
              : 'bg-blue-900 text-white border-blue-900 hover:bg-blue-950'
          }`}
        >
          {isDark ? '☀️ Денна тема' : '🌙 Нічна тема'}
        </button>
      </header>

      <main className="w-full max-w-4xl mx-auto my-5 px-4 grid grid-cols-1 md:grid-cols-2 gap-4 content-start flex-1">
        <section
          className={`p-4 border transition-colors duration-200 ${
            isDark
              ? 'bg-slate-800 border-slate-700 hover:border-blue-400'
              : 'bg-white border-gray-300 hover:border-blue-900'
          }`}
        >
          <h2
            className={`text-lg font-bold mb-2.5 pb-1 border-b ${
              isDark
                ? 'text-blue-300 border-slate-700'
                : 'text-blue-900 border-gray-300'
            }`}
          >
            Досвід роботи
          </h2>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>
              <strong>Офіціант</strong> — робота з клієнтами, командна робота та швидке вирішення завдань.
            </li>
            <li>
              <strong>Курси з програмування</strong> — створення простих програм та ігрових проєктів.
            </li>
          </ul>
        </section>

        <section
          className={`p-4 border transition-colors duration-200 ${
            isDark
              ? 'bg-slate-800 border-slate-700 hover:border-blue-400'
              : 'bg-white border-gray-300 hover:border-blue-900'
          }`}
        >
          <h2
            className={`text-lg font-bold mb-2.5 pb-1 border-b ${
              isDark
                ? 'text-blue-300 border-slate-700'
                : 'text-blue-900 border-gray-300'
            }`}
          >
            Освіта
          </h2>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>
              <strong>НУ «Львівська політехніка»</strong> — Кібербезпека (2024 — дотепер).
            </li>
            <li>
              <strong>Повна загальна середня освіта</strong> (11 класів).
            </li>
          </ul>
        </section>

        <section
          className={`p-4 border md:col-span-2 transition-colors duration-200 ${
            isDark
              ? 'bg-slate-800 border-slate-700 hover:border-blue-400'
              : 'bg-white border-gray-300 hover:border-blue-900'
          }`}
        >
          <h2
            className={`text-lg font-bold mb-2.5 pb-1 border-b ${
              isDark
                ? 'text-blue-300 border-slate-700'
                : 'text-blue-900 border-gray-300'
            }`}
          >
            Навички
          </h2>
          <ul className="flex flex-wrap gap-2">
            {['HTML', 'CSS', 'Java', 'Unity', 'Git'].map((skill) => (
              <li
                key={skill}
                className={`px-2.5 py-1 border text-sm ${
                  isDark
                    ? 'bg-slate-900 border-slate-600 text-gray-100'
                    : 'bg-gray-100 border-gray-400 text-gray-900'
                }`}
              >
                {skill}
              </li>
            ))}
          </ul>
        </section>

        <section className="md:col-span-2">
          <h2
            className={`text-lg font-bold mb-2.5 pb-1 border-b ${
              isDark
                ? 'text-blue-300 border-slate-700'
                : 'text-blue-900 border-gray-300'
            }`}
          >
            Відгуки попередніх роботодавців
          </h2>

          {isLoadingComments && <p>Завантаження відгуків...</p>}
          {!isLoadingComments && commentsError && <p>{commentsError}</p>}
          {!isLoadingComments && !commentsError && (
            <div className="space-y-2.5">
              {comments.map((comment) => (
                <div
                  key={comment.id}
                  className={`p-3 border transition-colors duration-200 ${
                    isDark
                      ? 'bg-slate-800 border-slate-700'
                      : 'bg-gray-50 border-gray-300'
                  }`}
                >
                  <p className="font-bold mb-1">{comment.name}</p>
                  <p
                    className={`text-sm mb-1.5 ${
                      isDark ? 'text-slate-400' : 'text-gray-600'
                    }`}
                  >
                    {comment.email}
                  </p>
                  <p>{comment.body}</p>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>

      <footer
        className={`text-center py-4 px-4 mt-5 border-t italic transition-colors duration-200 ${
          isDark
            ? 'border-slate-700 bg-slate-900 text-slate-300'
            : 'border-gray-300 bg-gray-200 text-gray-600'
        }`}
      >
        <p>© 2026 Богдан Демків</p>
        <div className="mt-3">
          <p>
            <strong>Інформація про браузер та ОС (localStorage):</strong>
          </p>
          <ul className="mt-2 space-y-0.5 text-sm break-words">
            {storageEntries.map(({ key, value }) => (
              <li key={key}>
                {key}: {value}
              </li>
            ))}
          </ul>
        </div>
      </footer>

      {isModalOpen && (
        <div
          className="fixed inset-0 bg-black/50 flex justify-center items-center p-4 z-50"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setIsModalOpen(false)
            }
          }}
        >
          <div
            className={`relative w-full max-w-md border-2 p-5 transition-colors duration-200 ${
              isDark
                ? 'bg-slate-800 border-blue-400 text-gray-100'
                : 'bg-white border-blue-900 text-gray-900'
            }`}
          >
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              aria-label="Закрити"
              className={`absolute top-2.5 right-3 text-2xl leading-none cursor-pointer ${
                isDark
                  ? 'text-slate-300 hover:text-blue-300'
                  : 'text-gray-600 hover:text-blue-900'
              }`}
            >
              &times;
            </button>
            <h2
              className={`text-lg font-bold mb-3 pb-1.5 border-b ${
                isDark
                  ? 'text-blue-300 border-slate-700'
                  : 'text-blue-900 border-gray-300'
              }`}
            >
              Зворотний зв'язок
            </h2>
            <form
              action="https://formspree.io/f/mdezlrkj"
              method="POST"
              className="flex flex-col gap-2"
            >
              <label htmlFor="contact-name" className="font-bold text-sm">
                Ім'я
              </label>
              <input
                type="text"
                id="contact-name"
                name="name"
                required
                className={`w-full p-2 border text-sm ${
                  isDark
                    ? 'bg-slate-900 text-gray-100 border-slate-600 focus:outline-2 focus:outline-blue-400 focus:border-blue-400'
                    : 'bg-white text-gray-900 border-gray-400 focus:outline-2 focus:outline-blue-900 focus:border-blue-900'
                }`}
              />

              <label htmlFor="contact-email" className="font-bold text-sm">
                Email
              </label>
              <input
                type="email"
                id="contact-email"
                name="email"
                required
                className={`w-full p-2 border text-sm ${
                  isDark
                    ? 'bg-slate-900 text-gray-100 border-slate-600 focus:outline-2 focus:outline-blue-400 focus:border-blue-400'
                    : 'bg-white text-gray-900 border-gray-400 focus:outline-2 focus:outline-blue-900 focus:border-blue-900'
                }`}
              />

              <label htmlFor="contact-phone" className="font-bold text-sm">
                Номер телефону
              </label>
              <input
                type="tel"
                id="contact-phone"
                name="phone"
                required
                className={`w-full p-2 border text-sm ${
                  isDark
                    ? 'bg-slate-900 text-gray-100 border-slate-600 focus:outline-2 focus:outline-blue-400 focus:border-blue-400'
                    : 'bg-white text-gray-900 border-gray-400 focus:outline-2 focus:outline-blue-900 focus:border-blue-900'
                }`}
              />

              <label htmlFor="contact-message" className="font-bold text-sm">
                Повідомлення
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                required
                className={`w-full p-2 border text-sm ${
                  isDark
                    ? 'bg-slate-900 text-gray-100 border-slate-600 focus:outline-2 focus:outline-blue-400 focus:border-blue-400'
                    : 'bg-white text-gray-900 border-gray-400 focus:outline-2 focus:outline-blue-900 focus:border-blue-900'
                }`}
              />

              <button
                type="submit"
                className={`mt-2 p-2.5 text-white cursor-pointer transition-colors duration-200 ${
                  isDark
                    ? 'bg-blue-600 hover:bg-blue-700'
                    : 'bg-blue-900 hover:bg-blue-950'
                }`}
              >
                Надіслати
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default App