import { Survey } from "survey-react-ui";
import "survey-core/survey-core.css";
import { createSurvey } from "./survey";
import "./App.css";
import { useState } from "react";
import { SurveyModel } from "survey-core";

function App() {
  const [survey] = useState(() => createSurvey());
  const [surveyResults, setSurveyResults] = useState<Record<string, unknown> | null>(null);

  const handleSurveyComplete = (completedSurvey: SurveyModel) => {
    setSurveyResults(completedSurvey.data);
  };

  if (survey.onComplete.length === 0) {
    survey.onComplete.add(handleSurveyComplete);
  }

  return (
    <div className="app">
      <div className="app-main">
        <div className="app-header">
          <h1>SurveyJS Playground</h1>
        </div>
        
        <div className="survey-container">
          <Survey model={survey} />
        </div>

        {surveyResults && (
          <div className="results-container">
            <h3>✓ Survey Completed</h3>
            <pre>{JSON.stringify(surveyResults, null, 2)}</pre>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
