'use client'

import { useState, useRef } from 'react'
import html2canvas from 'html2canvas'
import { Download, TrendingUp, Code, Zap } from 'lucide-react'

const templates = [
  {
    id: 1,
    type: 'Achievement',
    title: '🚀 Day {X} of Building Zerodha Clone',
    content: 'Just implemented real-time stock price updates using WebSocket!\n\n✅ What I learned:\n• WebSocket connections for live data\n• State management with Redux\n• Chart.js for candlestick charts\n• Performance optimization techniques\n\n💡 Key Insight: Real-time data streaming is challenging but incredibly rewarding when it works!\n\nCheck out the demo video in comments 👇\n\n#WebDevelopment #ReactJS #Trading #100DaysOfCode',
    gradient: 'from-blue-500 to-purple-600',
    emoji: '🚀'
  },
  {
    id: 2,
    type: 'Problem-Solution',
    title: '⚡ Solved a Critical Bug Today',
    content: 'Problem: Order execution was delayed by 3 seconds ❌\n\nRoot Cause:\n• Unnecessary API calls on every render\n• Heavy computation blocking UI thread\n• No debouncing on user input\n\nSolution:\n✅ Implemented useMemo & useCallback hooks\n✅ Added debouncing with 300ms delay\n✅ Moved calculations to Web Workers\n\nResult: Order execution now < 200ms ⚡\n\nLesson: Performance optimization is not optional in fintech!\n\n#WebPerformance #ReactOptimization #FinTech',
    gradient: 'from-orange-500 to-red-600',
    emoji: '⚡'
  },
  {
    id: 3,
    type: 'Learning Thread',
    title: '🧵 Building Authentication System',
    content: 'Thread: How I built secure authentication for my trading platform\n\n1️⃣ JWT tokens with httpOnly cookies\n2️⃣ Refresh token rotation\n3️⃣ Rate limiting with Redis\n4️⃣ 2FA using TOTP\n5️⃣ Session management\n\nDetailed breakdown:\n\n👉 JWT Strategy:\n• Access token: 15min expiry\n• Refresh token: 7 days\n• Stored in httpOnly cookies (XSS safe)\n\n👉 Security measures:\n• Bcrypt for password hashing\n• Rate limiting: 5 attempts/hour\n• CSRF protection\n\nBuilding in public! Code repo in my bio 🔗\n\n#Authentication #WebSecurity #FullStack',
    gradient: 'from-green-500 to-teal-600',
    emoji: '🧵'
  },
  {
    id: 4,
    type: 'Milestone',
    title: '🎉 Major Milestone Unlocked!',
    content: '10,000 lines of code later...\n\nMy Zerodha Clone is 70% complete! 🎊\n\n✨ Features completed:\n✅ User authentication & authorization\n✅ Real-time stock data integration\n✅ Interactive charts & analytics\n✅ Order placement system\n✅ Portfolio management\n✅ Watchlist functionality\n\n🚧 Coming next:\n⏳ Payment gateway integration\n⏳ Market news feed\n⏳ Mobile responsive design\n\nThis journey taught me more than any course could.\n\nStay tuned for the launch! 🚀\n\n#BuildInPublic #WebDev #FinTech #CodingJourney',
    gradient: 'from-pink-500 to-purple-600',
    emoji: '🎉'
  },
  {
    id: 5,
    type: 'Technical Deep-Dive',
    title: '🔥 Tech Stack Breakdown',
    content: 'How I\'m building a production-ready trading platform:\n\n🎨 Frontend:\n• Next.js 14 (App Router)\n• TypeScript for type safety\n• Tailwind CSS for styling\n• Chart.js for data visualization\n• Redux Toolkit for state\n\n⚙️ Backend:\n• Node.js + Express\n• PostgreSQL for data persistence\n• Redis for caching & sessions\n• WebSocket for real-time updates\n\n☁️ Infrastructure:\n• Vercel for frontend hosting\n• AWS EC2 for backend\n• Docker for containerization\n• GitHub Actions for CI/CD\n\nWhy this stack?\n👉 Scalability + Developer Experience\n\n#TechStack #WebDevelopment #SystemDesign',
    gradient: 'from-yellow-500 to-orange-600',
    emoji: '🔥'
  },
  {
    id: 6,
    type: 'Before-After',
    title: '📊 Progress Update: Week 1 vs Week 8',
    content: 'Week 1:\n❌ Basic HTML/CSS layout\n❌ Hardcoded stock data\n❌ No authentication\n❌ Single page app\n❌ No database\n\nWeek 8:\n✅ Full-stack application\n✅ Real-time data from APIs\n✅ Secure JWT authentication\n✅ Multi-page with routing\n✅ PostgreSQL + Redis\n✅ WebSocket integration\n✅ Responsive design\n✅ 80+ unit tests\n\nGrowth happens when you show up every day! 💪\n\nWhat are you building? Drop a comment! 👇\n\n#ProgressNotPerfection #CodingJourney #LearnInPublic',
    gradient: 'from-indigo-500 to-blue-600',
    emoji: '📊'
  },
  {
    id: 7,
    type: 'Tips & Tricks',
    title: '💡 5 Lessons from Building a Trading Platform',
    content: '1️⃣ Real-time data is expensive\n→ Cache aggressively with Redis\n→ Use WebSocket only when necessary\n\n2️⃣ User experience > Feature count\n→ Fast loading matters in trading\n→ Aim for < 2s page load\n\n3️⃣ Security cannot be an afterthought\n→ Sanitize all inputs\n→ Implement rate limiting from day 1\n\n4️⃣ Testing saves debugging time\n→ Write tests for critical features\n→ Use integration tests for APIs\n\n5️⃣ Document as you build\n→ Future you will thank present you\n→ Makes onboarding easier\n\nBuilding in public = learning in public 📚\n\n#CodingTips #WebDevelopment #SoftwareEngineering',
    gradient: 'from-cyan-500 to-blue-600',
    emoji: '💡'
  },
  {
    id: 8,
    type: 'Call-to-Action',
    title: '🎯 Challenge: Build With Me!',
    content: 'I\'m challenging myself to complete this Zerodha clone in 30 days.\n\nWant to join?\n\nHere\'s the roadmap:\n\nWeek 1-2: Core features\n• Authentication\n• Dashboard layout\n• Stock search\n\nWeek 3-4: Advanced features\n• Real-time updates\n• Charts & analytics\n• Order system\n\nWeek 5+: Polish & Deploy\n• Testing\n• Optimization\n• Production deployment\n\n🔗 Full roadmap & resources in my bio\n\nWho\'s ready to build something amazing?\nComment "I\'m in!" below! 👇\n\nLet\'s learn together! 🚀\n\n#30DayChallenge #BuildInPublic #WebDev #CodingCommunity',
    gradient: 'from-rose-500 to-pink-600',
    emoji: '🎯'
  },
  {
    id: 9,
    type: 'Behind-the-Scenes',
    title: '🎬 Reality of Building Real Projects',
    content: 'What I thought building a clone would be:\n• Copy UI ✅\n• Add some features ✅\n• Deploy ✅\n• Done in 2 weeks ✅\n\nWhat it actually is:\n• Understanding complex architecture 🤯\n• Debugging WebSocket connections 😅\n• Optimizing database queries 📊\n• Handling edge cases 🐛\n• Refactoring code 3 times 🔄\n• Learning cloud deployment ☁️\n• Writing documentation 📝\n• Still not done after 2 months 😂\n\nBut honestly? Best learning experience ever! 💯\n\nReal projects teach you what tutorials can\'t.\n\n#RealityCheck #CodingLife #WebDevelopment',
    gradient: 'from-violet-500 to-purple-600',
    emoji: '🎬'
  },
  {
    id: 10,
    type: 'Value-Packed',
    title: '🎓 Free Resources I Used',
    content: 'Building Zerodha clone with ZERO paid courses:\n\n📚 Learning Resources:\n• freeCodeCamp (Full stack basics)\n• Web Dev Simplified (React hooks)\n• Net Ninja (Next.js tutorials)\n• Fireship (Quick concepts)\n\n🛠️ Tools & APIs:\n• Figma (UI design - Free)\n• Postman (API testing - Free)\n• Alpha Vantage (Stock data API - Free tier)\n• Vercel (Hosting - Free)\n\n💻 Documentation:\n• MDN Web Docs\n• React official docs\n• Next.js documentation\n\nTotal spent: $0 💰\nSkills gained: Priceless 🚀\n\nYou don\'t need expensive courses to learn!\n\nSave this for later 🔖\n\n#FreeLearning #WebDev #LearnToCode',
    gradient: 'from-emerald-500 to-green-600',
    emoji: '🎓'
  }
]

export default function Home() {
  const [selectedTemplate, setSelectedTemplate] = useState(templates[0])
  const [dayNumber, setDayNumber] = useState('1')
  const templateRef = useRef<HTMLDivElement>(null)

  const downloadAsImage = async () => {
    if (templateRef.current) {
      const canvas = await html2canvas(templateRef.current, {
        scale: 2,
        backgroundColor: null,
      })
      const link = document.createElement('a')
      link.download = `linkedin-post-${selectedTemplate.id}.png`
      link.href = canvas.toDataURL()
      link.click()
    }
  }

  const customizeContent = (content: string) => {
    return content.replace('{X}', dayNumber)
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-white mb-4">
            🚀 LinkedIn Viral Post Generator
          </h1>
          <p className="text-xl text-gray-300 mb-2">
            For Your Zerodha Clone Project Series
          </p>
          <p className="text-gray-400">
            Algorithm-optimized templates designed for maximum engagement
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Template Selection */}
          <div className="lg:col-span-1">
            <div className="bg-gray-800 rounded-xl p-6 sticky top-6">
              <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                <TrendingUp className="text-green-400" />
                Templates
              </h2>
              <div className="space-y-3 max-h-[600px] overflow-y-auto pr-2">
                {templates.map((template) => (
                  <button
                    key={template.id}
                    onClick={() => setSelectedTemplate(template)}
                    className={`w-full text-left p-4 rounded-lg transition-all template-card ${
                      selectedTemplate.id === template.id
                        ? 'bg-gradient-to-r ' + template.gradient + ' text-white'
                        : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <span className="text-2xl">{template.emoji}</span>
                      <div>
                        <div className="font-semibold text-sm mb-1">{template.type}</div>
                        <div className="text-xs opacity-90 line-clamp-2">
                          {template.title.replace('{X}', dayNumber)}
                        </div>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Preview & Customize */}
          <div className="lg:col-span-2 space-y-6">
            {/* Customization Options */}
            <div className="bg-gray-800 rounded-xl p-6">
              <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <Zap className="text-yellow-400" />
                Customize
              </h3>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Day Number
                  </label>
                  <input
                    type="number"
                    value={dayNumber}
                    onChange={(e) => setDayNumber(e.target.value)}
                    className="w-full px-4 py-2 bg-gray-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="1"
                    min="1"
                  />
                </div>
                <div className="flex items-end">
                  <button
                    onClick={downloadAsImage}
                    className="w-full px-6 py-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-lg font-semibold hover:from-green-600 hover:to-emerald-700 transition-all flex items-center justify-center gap-2"
                  >
                    <Download size={20} />
                    Download as Image
                  </button>
                </div>
              </div>
            </div>

            {/* Template Preview */}
            <div className="bg-gray-800 rounded-xl p-6">
              <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <Code className="text-blue-400" />
                Preview
              </h3>

              {/* LinkedIn Post Mockup */}
              <div ref={templateRef} className="bg-white rounded-xl p-8 shadow-2xl">
                {/* Header */}
                <div className="flex items-start gap-4 mb-6">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-2xl font-bold">
                    YN
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-gray-900 text-lg">Your Name</h4>
                    <p className="text-gray-600 text-sm">
                      Full Stack Developer | Building Zerodha Clone
                    </p>
                    <p className="text-gray-500 text-xs mt-1">2h • 🌍</p>
                  </div>
                </div>

                {/* Content */}
                <div className="space-y-4">
                  <h3 className="text-2xl font-bold text-gray-900">
                    {customizeContent(selectedTemplate.title)}
                  </h3>
                  <p className="text-gray-800 whitespace-pre-line leading-relaxed">
                    {customizeContent(selectedTemplate.content)}
                  </p>
                </div>

                {/* Engagement Bar */}
                <div className="mt-6 pt-4 border-t border-gray-200 flex items-center justify-between text-gray-600 text-sm">
                  <div className="flex gap-6">
                    <span>👍 💡 🎉 247 reactions</span>
                    <span>38 comments</span>
                    <span>52 reposts</span>
                  </div>
                </div>
              </div>

              {/* Text Copy Section */}
              <div className="mt-6">
                <div className="bg-gray-700 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-semibold text-white">Copy Text</h4>
                    <button
                      onClick={() => {
                        navigator.clipboard.writeText(
                          customizeContent(selectedTemplate.title) + '\n\n' + customizeContent(selectedTemplate.content)
                        )
                        alert('Copied to clipboard!')
                      }}
                      className="px-4 py-1 bg-blue-600 text-white rounded text-sm hover:bg-blue-700 transition-all"
                    >
                      Copy
                    </button>
                  </div>
                  <pre className="text-gray-300 text-sm whitespace-pre-wrap">
                    {customizeContent(selectedTemplate.title)}{'\n\n'}
                    {customizeContent(selectedTemplate.content)}
                  </pre>
                </div>
              </div>
            </div>

            {/* Viral Tips */}
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-6 text-white">
              <h3 className="text-xl font-bold mb-4">🔥 Viral Post Secrets</h3>
              <ul className="space-y-2 text-sm">
                <li>✅ Post between 8-10 AM or 5-7 PM (peak engagement times)</li>
                <li>✅ Use 3-5 relevant hashtags (avoid spam)</li>
                <li>✅ Add a call-to-action in comments</li>
                <li>✅ Respond to comments within first hour</li>
                <li>✅ Include visuals: code screenshots, demos, diagrams</li>
                <li>✅ Tag relevant people/companies (when appropriate)</li>
                <li>✅ Keep paragraphs short (2-3 lines max)</li>
                <li>✅ Use emojis strategically for visual breaks</li>
              </ul>
            </div>

            {/* Posting Strategy */}
            <div className="bg-gray-800 rounded-xl p-6">
              <h3 className="text-xl font-bold text-white mb-4">📅 Posting Strategy</h3>
              <div className="grid sm:grid-cols-2 gap-4 text-sm text-gray-300">
                <div className="bg-gray-700 p-4 rounded-lg">
                  <div className="font-semibold text-white mb-2">Week 1-2</div>
                  <div>Share daily progress, small wins, initial challenges</div>
                </div>
                <div className="bg-gray-700 p-4 rounded-lg">
                  <div className="font-semibold text-white mb-2">Week 3-4</div>
                  <div>Technical deep-dives, problem-solving posts</div>
                </div>
                <div className="bg-gray-700 p-4 rounded-lg">
                  <div className="font-semibold text-white mb-2">Week 5-6</div>
                  <div>Behind-the-scenes, reality checks, lessons learned</div>
                </div>
                <div className="bg-gray-700 p-4 rounded-lg">
                  <div className="font-semibold text-white mb-2">Week 7-8</div>
                  <div>Milestones, launch updates, call-to-action posts</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-12 text-center text-gray-400 text-sm">
          <p>💡 Pro Tip: Consistency is key! Post 3-4 times per week for best results</p>
          <p className="mt-2">Built for developers who build in public 🚀</p>
        </div>
      </div>
    </main>
  )
}
