// Motor ayrı iş parçacığında: hesap sürerken tahta donmaz.
import { scoreMoves } from './src/engine.js';

onmessage = ({ data: fen }) => postMessage({ fen, scores: scoreMoves(fen) });
