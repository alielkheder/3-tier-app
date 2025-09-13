import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import axios from 'axios';
import App from './App';

// Mock axios
jest.mock('axios');
const mockedAxios = axios;

describe('App Component', () => {
  beforeEach(() => {
    mockedAxios.get.mockResolvedValue({
      data: [
        {
          id: 1,
          title: 'Test Task',
          description: 'Test Description',
          completed: false,
          created_at: '2023-01-01T00:00:00Z',
          updated_at: '2023-01-01T00:00:00Z'
        }
      ]
    });
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('renders task manager title', () => {
    render(<App />);
    expect(screen.getByText('Task Manager')).toBeInTheDocument();
  });

  test('renders task form', () => {
    render(<App />);
    expect(screen.getByLabelText('Task Title')).toBeInTheDocument();
    expect(screen.getByLabelText('Description')).toBeInTheDocument();
    expect(screen.getByText('Add Task')).toBeInTheDocument();
  });

  test('fetches and displays tasks on load', async () => {
    render(<App />);
    
    await waitFor(() => {
      expect(mockedAxios.get).toHaveBeenCalledWith('http://localhost:5000/api/tasks');
    });
    
    await waitFor(() => {
      expect(screen.getByText('Test Task')).toBeInTheDocument();
    });
  });

  test('creates a new task', async () => {
    mockedAxios.post.mockResolvedValue({
      data: {
        id: 2,
        title: 'New Task',
        description: 'New Description',
        completed: false,
        created_at: '2023-01-01T00:00:00Z',
        updated_at: '2023-01-01T00:00:00Z'
      }
    });

    render(<App />);
    
    // Wait for initial load
    await waitFor(() => {
      expect(screen.getByText('Test Task')).toBeInTheDocument();
    });

    // Fill form
    fireEvent.change(screen.getByLabelText('Task Title'), {
      target: { value: 'New Task' }
    });
    fireEvent.change(screen.getByLabelText('Description'), {
      target: { value: 'New Description' }
    });

    // Submit form
    fireEvent.click(screen.getByText('Add Task'));

    await waitFor(() => {
      expect(mockedAxios.post).toHaveBeenCalledWith('http://localhost:5000/api/tasks', {
        title: 'New Task',
        description: 'New Description'
      });
    });
  });

  test('handles form submission with empty title', async () => {
    render(<App />);
    
    // Try to submit without title
    fireEvent.click(screen.getByText('Add Task'));
    
    // Form should not submit (required field)
    expect(mockedAxios.post).not.toHaveBeenCalled();
  });

  test('toggles task completion', async () => {
    mockedAxios.put.mockResolvedValue({ data: {} });

    render(<App />);
    
    await waitFor(() => {
      expect(screen.getByText('Test Task')).toBeInTheDocument();
    });

    // Click checkbox
    const checkbox = screen.getByRole('checkbox');
    fireEvent.click(checkbox);

    await waitFor(() => {
      expect(mockedAxios.put).toHaveBeenCalledWith('http://localhost:5000/api/tasks/1', {
        id: 1,
        title: 'Test Task',
        description: 'Test Description',
        completed: true,
        created_at: '2023-01-01T00:00:00Z',
        updated_at: '2023-01-01T00:00:00Z'
      });
    });
  });

  test('handles API errors gracefully', async () => {
    mockedAxios.get.mockRejectedValue(new Error('API Error'));

    render(<App />);
    
    await waitFor(() => {
      expect(screen.getByText('Failed to fetch tasks. Please try again later.')).toBeInTheDocument();
    });
  });
});
