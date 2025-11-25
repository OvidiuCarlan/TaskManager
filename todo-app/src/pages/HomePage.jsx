import React from 'react';
import { Paper, Typography, Button, Box } from '@mui/material';
import { Link } from 'react-router-dom';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import { useGlobalState } from '../GlobalStateAssessment';

export default function HomePage() {
  const { todos } = useGlobalState();
  
  const completedCount = todos?.filter(todo => todo.completed).length || 0;
  const totalCount = todos?.length || 0;

  return (
    <Box sx={{ width: '100%' }}>
      <Paper sx={{ p: 4, textAlign: 'center', mb: 4 }}>
        <CheckCircleOutlineIcon sx={{ fontSize: 60, color: 'primary.main', mb: 2 }} />
        <Typography variant="h3" gutterBottom sx={{ fontWeight: 'bold' }}>
          Welcome to TaskManager
        </Typography>
        <Typography variant="h6" color="text.secondary" paragraph>
          The fastest and simplest way to manage your tasks
        </Typography>
        <Button
          variant="contained"
          size="large"
          component={Link}
          to="/todos"
          sx={{ mt: 2 }}
        >
          Go to My Tasks
        </Button>
      </Paper>

      <Box sx={{ display: 'flex', gap: 3, flexWrap: 'wrap' }}>
        <Box sx={{ flex: '1 1 300px' }}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h5" gutterBottom sx={{ fontWeight: 'bold' }}>
              Your Progress
            </Typography>
            <Typography variant="h2" color="primary.main" sx={{ my: 2 }}>
              {completedCount} / {totalCount}
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Tasks completed
            </Typography>
          </Paper>
        </Box>
        <Box sx={{ flex: '1 1 300px' }}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h5" gutterBottom sx={{ fontWeight: 'bold' }}>
              Quick Start
            </Typography>
            <Typography variant="body1" paragraph>
              Get started by adding your first task. Keep track of everything you need to do
              in one place.
            </Typography>
            <Button variant="outlined" component={Link} to="/todos">
              Add Your First Task
            </Button>
          </Paper>
        </Box>
      </Box>
    </Box>
  );
}