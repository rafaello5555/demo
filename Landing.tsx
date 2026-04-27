import { Link } from "react-router";
import {
  CreditCard,
  TrendingUp,
  Shield,
  ChevronRight,
} from "lucide-react";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";

export function Landing() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="container mx-auto px-4 py-12 max-w-6xl">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 mb-6">
            <CreditCard className="w-12 h-12 text-blue-600" />
            <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Capital Readiness Score
            </h1>
          </div>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Let's Calculate Your Capital Readiness Score. Takes
            less than 10 minutes. Answer based on your current
            company activity
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-12">
          <Card className="p-6 text-center hover:shadow-lg transition-shadow">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <TrendingUp className="w-8 h-8 text-blue-600" />
            </div>
            <h3 className="text-xl font-semibold mb-2">
              Instant Assessment
            </h3>
            <p className="text-gray-600">
              Complete our comprehensive questionnaire and get
              your score immediately
            </p>
          </Card>

          <Card className="p-6 text-center hover:shadow-lg transition-shadow">
            <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Shield className="w-8 h-8 text-purple-600" />
            </div>
            <h3 className="text-xl font-semibold mb-2">
              Secure & Private
            </h3>
            <p className="text-gray-600">
              Your information is completely private and never
              shared with third parties
            </p>
          </Card>
        </div>

        <Card className="p-8 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-4">
              Ready to Check Your Capital Readiness?
            </h2>
            <p className="text-lg mb-8 text-blue-50">
              Answer quick questions to understand where you
              stand and what steps you can take to improve
            </p>
            <Link to="/assessment">
              <Button
                size="lg"
                variant="secondary"
                className="text-lg px-8 py-6 hover:scale-105 transition-transform"
              >
                Start Assessment
                <ChevronRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </div>
        </Card>

        <div className="mt-16 text-center">
          <h3 className="text-2xl font-semibold mb-6">
            What to Expect
          </h3>
          <div className="grid md:grid-cols-5 gap-4 text-left">
            <div className="flex gap-3">
              <div className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">
                1
              </div>
              <div>
                <h4 className="font-semibold mb-1">
                  Revenue behavior
                </h4>
                <p className="text-sm text-gray-600">
                  Can you repay?
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <div className="flex-shrink-0 w-8 h-8 bg-purple-600 text-white rounded-full flex items-center justify-center font-bold">
                2
              </div>
              <div>
                <h4 className="font-semibold mb-1">
                  Margin clarity
                </h4>
                <p className="text-sm text-gray-600">
                  Is there profit?
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <div className="flex-shrink-0 w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center font-bold">
                3
              </div>
              <div>
                <h4 className="font-semibold mb-1">
                  Financial discipline
                </h4>
                <p className="text-sm text-gray-600">
                  Can you manage money?
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <div className="flex-shrink-0 w-8 h-8 bg-yellow-600 text-white rounded-full flex items-center justify-center font-bold">
                4
              </div>
              <div>
                <h4 className="font-semibold mb-1">
                  Operational structure
                </h4>
                <p className="text-sm text-gray-600">
                  Are you legitimate?
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <div className="flex-shrink-0 w-8 h-8 bg-orange-600 text-white rounded-full flex items-center justify-center font-bold">
                5
              </div>
              <div>
                <h4 className="font-semibold mb-1">
                  Get Results
                </h4>
                <p className="text-sm text-gray-600">
                  Instant score & insights
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
