import { Link, useParams } from 'react-router-dom';
import { Button } from '@ep/ui';
import { InteractiveQuiz } from '../components/InteractiveQuiz.jsx';

export function QuizPage() {
  const { source } = useParams();
  const isLesson = source?.startsWith('lesson:');
  const backLink = isLesson ? `/grammar/${source.slice(7)}` : `/topics/${source?.slice(6) || ''}`;

  return (
    <div className="ep-container ep-stack" style={{ maxWidth: 740, gap: 18 }}>
      <div className="ep-between">
        <h2 style={{ margin: 0 }}>Luyện tập & Kiểm tra</h2>
        <Link to={backLink}>
          <Button variant="secondary" size="sm">← Quay lại bài học</Button>
        </Link>
      </div>
      <InteractiveQuiz source={source} />
    </div>
  );
}
