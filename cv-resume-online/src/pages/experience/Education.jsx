import { Box } from '@mui/material';
import SchoolIcon from '@mui/icons-material/School';
import TimelineItem from '../../components/TimelineItem.jsx';
import { profile } from '../../data/profile.js';

// Child route: /experience/pendidikan
export default function Education() {
  return (
    <Box>
      {profile.education.map((item) => (
        <TimelineItem key={item.title} icon={<SchoolIcon />} item={item} />
      ))}
    </Box>
  );
}
