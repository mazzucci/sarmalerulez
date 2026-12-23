// The recipe and calculator pages count their visits like the game does.
import { countVisit } from './visit.js?v=202612230805'
countVisit(location.pathname.startsWith('/calculator') ? 'calculator' : 'recipe')
