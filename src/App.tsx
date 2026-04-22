import { useState, useEffect } from 'react'
import { marked } from 'marked'
import DOMPurify from 'dompurify'
import './App.css'

interface Formula {
  id: string
  category: string
  title: string
  content: string
  tags: string[]
}

const defaultFormulas: Formula[] = [
  {
    id: '1',
    category: '数学',
    title: '二次方程求根公式',
    content: `## 二次方程求根公式

对于一元二次方程：

$$ax^2 + bx + c = 0 \quad (a \\neq 0)$$

### 求根公式

$$x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$$

### 判别式

$$\\Delta = b^2 - 4ac$$

- 当 $\\Delta > 0$ 时，方程有两个不相等的实数根
- 当 $\\Delta = 0$ 时，方程有两个相等的实数根
- 当 $\\Delta < 0$ 时，方程没有实数根

### 示例

解方程：$x^2 - 5x + 6 = 0$

$$x = \\frac{5 \\pm \\sqrt{25 - 24}}{2} = \\frac{5 \\pm 1}{2}$$

所以 $x_1 = 3$，$x_2 = 2$`,
    tags: ['代数', '方程']
  },
  {
    id: '2',
    category: '数学',
    title: '三角函数基本公式',
    content: `## 三角函数基本公式

### 基本恒等式

$$\\sin^2\\theta + \\cos^2\\theta = 1$$

$$1 + \\tan^2\\theta = \\sec^2\\theta$$

$$1 + \\cot^2\\theta = \\csc^2\\theta$$

### 和角公式

$$\\sin(A + B) = \\sin A \\cos B + \\cos A \\sin B$$

$$\\cos(A + B) = \\cos A \\cos B - \\sin A \\sin B$$

$$\\tan(A + B) = \\frac{\\tan A + \\tan B}{1 - \\tan A \\tan B}$$

### 倍角公式

$$\\sin 2A = 2\\sin A \\cos A$$

$$\\cos 2A = \\cos^2 A - \\sin^2 A = 2\\cos^2 A - 1 = 1 - 2\\sin^2 A$$`,
    tags: ['三角函数', '恒等式']
  },
  {
    id: '3',
    category: '物理',
    title: '牛顿运动定律',
    content: `## 牛顿运动定律

### 第一定律（惯性定律）

$$\\sum F = 0 \\Rightarrow a = 0$$

物体保持静止或匀速直线运动状态，除非有外力迫使它改变这种状态。

### 第二定律（加速度定律）

$$F = ma$$

物体的加速度与所受合外力成正比，与质量成反比。

### 第三定律（作用力与反作用力）

$$F_{12} = -F_{21}$$

两个物体之间的作用力和反作用力总是大小相等、方向相反。

### 万有引力定律

$$F = G\\frac{m_1 m_2}{r^2}$$

其中 $G = 6.67 \\times 10^{-11} \\text{N}\\cdot\\text{m}^2/\\text{kg}^2$`,
    tags: ['力学', '经典物理']
  },
  {
    id: '4',
    category: '物理',
    title: '能量守恒',
    content: `## 能量守恒

### 动能

$$E_k = \\frac{1}{2}mv^2$$

### 重力势能

$$E_p = mgh$$

### 弹性势能

$$E_e = \\frac{1}{2}kx^2$$

### 机械能守恒

$$E_{total} = E_k + E_p = \\text{常数}$$

（仅在保守力作用下成立）

### 功

$$W = F \\cdot s \\cdot \\cos\\theta$$

### 功率

$$P = \\frac{W}{t} = F \\cdot v$$`,
    tags: ['能量', '功']
  },
  {
    id: '5',
    category: '化学',
    title: '理想气体状态方程',
    content: `## 理想气体状态方程

### 基本方程

$$PV = nRT$$

其中：
- $P$：压强（Pa）
- $V$：体积（m³）
- $n$：物质的量（mol）
- $R$：气体常数 $8.314 \\text{J}/(\\text{mol}\\cdot\\text{K})$
- $T$：热力学温度（K）

### 变形公式

$$\\frac{P_1 V_1}{T_1} = \\frac{P_2 V_2}{T_2}$$

### 密度形式

$$PM = \\rho RT$$

其中 $M$ 为摩尔质量，$\\rho$ 为密度`,
    tags: ['热力学', '气体']
  },
  {
    id: '6',
    category: '化学',
    title: '化学反应速率',
    content: `## 化学反应速率

### 反应速率定义

$$v = \\frac{1}{\\nu_i} \\frac{d c_i}{d t}$$

其中 $\\nu_i$ 为化学计量数

### 质量作用定律

对于反应 $aA + bB \\rightarrow cC + dD$：

$$v = k[A]^a[B]^b$$

### 阿累尼乌斯方程

$$k = A \\cdot e^{-E_a/RT}$$

或

$$\\ln k = \\ln A - \\frac{E_a}{RT}$$

其中：
- $k$：速率常数
- $A$：指前因子
- $E_a$：活化能
- $R$：气体常数
- $T$：温度`,
    tags: ['动力学', '反应速率']
  },
  {
    id: '7',
    category: '计算机',
    title: '时间复杂度',
    content: `## 常见算法时间复杂度

### 常数时间

$$O(1)$$

数组访问、哈希表查找

### 对数时间

$$O(\\log n)$$

二分查找

### 线性时间

$$O(n)$$

线性查找、遍历数组

### 线性对数时间

$$O(n \\log n)$$

快速排序、归并排序

### 平方时间

$$O(n^2)$$

冒泡排序、选择排序

### 指数时间

$$O(2^n)$$

斐波那契数列（递归）

### 阶乘时间

$$O(n!)$$

全排列问题`,
    tags: ['算法', '复杂度']
  },
  {
    id: '8',
    category: '计算机',
    title: '几何公式',
    content: `## 几何公式

### 圆

面积：$$S = \\pi r^2$$

周长：$$C = 2\\pi r$$

### 球

表面积：$$S = 4\\pi r^2$$

体积：$$V = \\frac{4}{3}\\pi r^3$$

### 三角形

面积：$$S = \\frac{1}{2}bh$$

海伦公式：$$S = \\sqrt{s(s-a)(s-b)(s-c)}$$

其中 $s = \\frac{a+b+c}{2}$

### 勾股定理

$$a^2 + b^2 = c^2$$

### 两点间距离

$$d = \\sqrt{(x_2-x_1)^2 + (y_2-y_1)^2}$$`,
    tags: ['几何', '数学']
  }
]

const categories = ['全部', '数学', '物理', '化学', '计算机']

function App() {
  const [formulas, setFormulas] = useState<Formula[]>([])
  const [selectedCategory, setSelectedCategory] = useState('全部')
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedFormula, setSelectedFormula] = useState<Formula | null>(null)
  const [favorites, setFavorites] = useState<string[]>([])

  useEffect(() => {
    const saved = localStorage.getItem('formulas')
    const savedFavorites = localStorage.getItem('formulaFavorites')
    if (saved) {
      setFormulas(JSON.parse(saved))
    } else {
      setFormulas(defaultFormulas)
      localStorage.setItem('formulas', JSON.stringify(defaultFormulas))
    }
    if (savedFavorites) {
      setFavorites(JSON.parse(savedFavorites))
    }
  }, [])

  useEffect(() => {
    localStorage.setItem('formulaFavorites', JSON.stringify(favorites))
  }, [favorites])

  const filteredFormulas = formulas.filter(f => {
    const matchesCategory = selectedCategory === '全部' || f.category === selectedCategory
    const matchesSearch = f.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          f.tags.some(t => t.toLowerCase().includes(searchTerm.toLowerCase()))
    return matchesCategory && matchesSearch
  })

  const renderMarkdown = (content: string) => {
    const html = marked.parse(content, { async: false }) as string
    const cleanHtml = DOMPurify.sanitize(html)
    return { __html: cleanHtml }
  }

  const toggleFavorite = (id: string) => {
    setFavorites(prev => 
      prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]
    )
  }

  return (
    <div className="app">
      <header className="header">
        <h1>📖 公式参考手册</h1>
        <div className="search-box">
          <input
            type="text"
            placeholder="搜索公式或标签..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </header>

      <div className="main-container">
        <aside className="sidebar">
          <div className="category-filter">
            <h3>分类</h3>
            {categories.map(cat => (
              <button
                key={cat}
                className={selectedCategory === cat ? 'active' : ''}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="formula-list">
            <h3>公式列表</h3>
            {filteredFormulas.map(f => (
              <div
                key={f.id}
                className={`formula-item ${selectedFormula?.id === f.id ? 'active' : ''}`}
                onClick={() => setSelectedFormula(f)}
              >
                <span className="formula-category">{f.category}</span>
                <span className="formula-title">{f.title}</span>
                <div className="formula-tags">
                  {f.tags.map(tag => <span key={tag} className="tag">{tag}</span>)}
                </div>
              </div>
            ))}
          </div>
        </aside>

        <main className="content">
          {selectedFormula ? (
            <div className="formula-detail">
              <div className="detail-header">
                <div className="header-left">
                  <span className="detail-category">{selectedFormula.category}</span>
                  <h2>{selectedFormula.title}</h2>
                  <div className="detail-tags">
                    {selectedFormula.tags.map(tag => <span key={tag} className="tag">{tag}</span>)}
                  </div>
                </div>
                <button
                  className={`favorite-btn ${favorites.includes(selectedFormula.id) ? 'active' : ''}`}
                  onClick={() => toggleFavorite(selectedFormula.id)}
                >
                  {favorites.includes(selectedFormula.id) ? '★' : '☆'}
                </button>
              </div>
              <div 
                className="formula-content"
                dangerouslySetInnerHTML={renderMarkdown(selectedFormula.content)}
              />
            </div>
          ) : (
            <div className="welcome">
              <h2>欢迎使用公式参考手册</h2>
              <p>从左侧列表选择一个公式查看详情</p>
              <div className="stats">
                <div className="stat-item">
                  <span className="stat-number">{formulas.length}</span>
                  <span className="stat-label">总公式数</span>
                </div>
                <div className="stat-item">
                  <span className="stat-number">{categories.length - 1}</span>
                  <span className="stat-label">分类数</span>
                </div>
                <div className="stat-item">
                  <span className="stat-number">{favorites.length}</span>
                  <span className="stat-label">收藏数</span>
                </div>
              </div>
              <div className="quick-links">
                <h3>快速访问</h3>
                <div className="quick-grid">
                  {formulas.slice(0, 4).map(f => (
                    <button
                      key={f.id}
                      className="quick-item"
                      onClick={() => setSelectedFormula(f)}
                    >
                      <span className="quick-category">{f.category}</span>
                      <span className="quick-title">{f.title}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  )
}

export default App
