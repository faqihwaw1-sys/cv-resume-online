import { Box } from '@mui/material';
import WorkIcon from '@mui/icons-material/Work';
import TimelineItem from '../../components/TimelineItem.jsx';
import { profile } from '../../data/profile.js';

// Child route: /experience/pekerjaan
export default function Work() {
  return (
    <Box>
      {profile.experience.map((item) => (
        <TimelineItem key={item.title} icon={<WorkIcon />} item={item} />
      ))}
    </Box>
  );
}
