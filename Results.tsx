import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router';
import { motion } from 'motion/react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Progress } from '../components/ui/progress';
import {
  TrendingUp,
  AlertCircle,
  CheckCircle,
  ArrowRight,
  Download,
  Share2,
  RotateCcw,
} from 'lucide-react';

interface ScoreCategory {
  range: [number, number];
  label: string;
  color: string;
  description: string;
  bgColor: string;
  icon: any;
}

const scoreCategories: ScoreCategory[] = [
  {
    range: [0, 45],
    label: 'NOT FUNDABLE',
    color: 'text-red-600',
    bgColor: 'bg-red-50 border-red-200',
    description:
      'Inconsistent revenue, weak structure, higher lender risk',
    icon: AlertCircle,
  },
  {
    range: [46, 75],
    label: 'DEVELOPING',
    color: 'text-yellow-600',
    bgColor: 'bg-yellow-50 border-yellow-200',
    description:
      'Revenue present, partial structure, need improvement before capital',
    icon: TrendingUp,
  },
  {
    range: [76, 100],
    label: 'CAPITAL READY',
    color: 'text-green-600',
    bgColor: 'bg-green-50 border-green-200',
    description:
      'Consistent revenue, clear margins, strong financial discipline, aligned with underwriting expectations',
    icon: CheckCircle,
  },
];

export function Results() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [animatedScore, setAnimatedScore] = useState(0);

  const percentage = parseInt(searchParams.get('percentage') || '0');
  const pillar1Score = parseInt(searchParams.get('pillar1') || '0');
  const pillar2Score = parseInt(searchParams.get('pillar2') || '0');
  const pillar3Score = parseInt(searchParams.get('pillar3') || '0');
  const pillar4Score = parseInt(searchParams.get('pillar4') || '0');
  const pillar5Score = parseInt(searchParams.get('pillar5') || '0');

  const category = scoreCategories.find(
    (cat) => percentage >= cat.range[0] && percentage <= cat.range[1]
  ) || scoreCategories[0];

  const Icon = category.icon;

  useEffect(() => {
    const duration = 2000;
    const steps = 60;
    const increment = percentage / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= percentage) {
        setAnimatedScore(percentage);
        clearInterval(timer);
      } else {
        setAnimatedScore(Math.floor(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [percentage]);


  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Card className={`p-8 mb-6 border-2 ${category.bgColor}`}>
            <div className="text-center mb-6">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-white shadow-lg mb-4">
                <Icon className={`w-10 h-10 ${category.color}`} />
              </div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                Your Capital Readiness Score
              </h1>
              <div className="flex items-center justify-center gap-4 mb-4">
                <motion.div
                  className="text-6xl font-bold"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.3, type: 'spring', stiffness: 200 }}
                >
                  <span className={category.color}>{animatedScore}</span>
                  <span className="text-gray-400 text-3xl">/100</span>
                </motion.div>
              </div>
              <div className="max-w-md mx-auto mb-4">
                <Progress value={animatedScore} className="h-3" />
              </div>
              <div className={`inline-block px-4 py-2 rounded-full ${category.color} font-semibold text-lg`}>
                {category.label}
              </div>
              <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
                {category.description}
              </p>
            </div>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Card className="p-8 mb-6">
            <h2 className="text-2xl font-bold mb-6">Score by Pillar</h2>
            <div className="grid md:grid-cols-5 gap-4">
              <div className="text-center p-4 bg-blue-50 rounded-lg border border-blue-200">
                <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold mx-auto mb-3">
                  {pillar1Score}
                </div>
                <h4 className="font-semibold mb-1">Revenue Consistency</h4>
                <p className="text-xs text-gray-600">30% weight</p>
              </div>
              <div className="text-center p-4 bg-purple-50 rounded-lg border border-purple-200">
                <div className="w-12 h-12 bg-purple-600 text-white rounded-full flex items-center justify-center font-bold mx-auto mb-3">
                  {pillar2Score}
                </div>
                <h4 className="font-semibold mb-1">Margin Clarity</h4>
                <p className="text-xs text-gray-600">25% weight</p>
              </div>
              <div className="text-center p-4 bg-green-50 rounded-lg border border-green-200">
                <div className="w-12 h-12 bg-green-600 text-white rounded-full flex items-center justify-center font-bold mx-auto mb-3">
                  {pillar3Score}
                </div>
                <h4 className="font-semibold mb-1">Financial Discipline</h4>
                <p className="text-xs text-gray-600">20% weight</p>
              </div>
              <div className="text-center p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                <div className="w-12 h-12 bg-yellow-600 text-white rounded-full flex items-center justify-center font-bold mx-auto mb-3">
                  {pillar4Score}
                </div>
                <h4 className="font-semibold mb-1">Operational Structure</h4>
                <p className="text-xs text-gray-600">15% weight</p>
              </div>
              <div className="text-center p-4 bg-orange-50 rounded-lg border border-orange-200">
                <div className="w-12 h-12 bg-orange-600 text-white rounded-full flex items-center justify-center font-bold mx-auto mb-3">
                  {pillar5Score}
                </div>
                <h4 className="font-semibold mb-1">Capital Experience</h4>
                <p className="text-xs text-gray-600">10% weight</p>
              </div>
            </div>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <Card className="p-8 bg-gradient-to-r from-blue-600 to-purple-600 text-white mb-6">
            <h2 className="text-2xl font-bold mb-4">Ready to Take the Next Step?</h2>
            <p className="text-blue-50 mb-6">
              Join our platform to access capital, get personalized business guidance, and exclusive
              tools to grow your business. Or attend our upcoming summit to learn from
              industry experts and connect with investors.
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              <Button
                size="lg"
                variant="secondary"
                className="w-full text-lg hover:scale-105 transition-transform"
              >
                Join Our Platform
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="w-full text-lg bg-white/10 border-white/30 text-white hover:bg-white/20 hover:scale-105 transition-transform"
              >
                Register for Summit
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </div>
          </Card>
        </motion.div>

        <div className="flex flex-wrap gap-4 justify-center mt-8">
          <Button variant="outline" size="lg">
            <Download className="mr-2 w-4 h-4" />
            Download Report
          </Button>
          <Button variant="outline" size="lg">
            <Share2 className="mr-2 w-4 h-4" />
            Share Results
          </Button>
          <Button variant="outline" size="lg" onClick={() => navigate('/assessment')}>
            <RotateCcw className="mr-2 w-4 h-4" />
            Retake Assessment
          </Button>
        </div>
      </div>
    </div>
  );
}
