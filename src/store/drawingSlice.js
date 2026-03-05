import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  color: '#ffffff',
  strokeWeight: 4,
  tool: 'brush', // 'brush' | 'eraser'
};

const drawingSlice = createSlice({
  name: 'drawing',
  initialState,
  reducers: {//reducer更新state
    setColor: (state, action) => {
      state.color = action.payload;
    },
    setStrokeWeight: (state, action) => {
      state.strokeWeight = action.payload;
    },
    setTool: (state, action) => {
      state.tool = action.payload;
    },
    resetDrawingState: (state) => {
      state.color = '#ffffff';
      state.strokeWeight = 4;
      state.tool = 'brush';
    }
  },
});

export const { setColor, setStrokeWeight, setTool, resetDrawingState } = drawingSlice.actions;//2.触发Action Creator
export default drawingSlice.reducer;
