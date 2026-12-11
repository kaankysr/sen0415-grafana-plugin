import React from 'react';
import { SceneComponentProps, SceneObjectBase, SceneObjectState } from '@grafana/scenes';
import { Input } from '@grafana/ui';

interface CustomSceneObjectState extends SceneObjectState {
  counter: number;
}

export class CustomSceneObject extends SceneObjectBase<CustomSceneObjectState> {
  static Component = CustomSceneObjectRenderer;

  onValueChange = (value: number) => {
    this.setState({ counter: value });
  };
}

function CustomSceneObjectRenderer({ model }: SceneComponentProps<CustomSceneObject>) {
  const state = model.useState();

  return (
    <div>
      <div style={{ marginBottom: '12px', fontWeight: 'bold', fontSize: '16px' }}>
        Developed by Arda Kaan Kayserlioğlu (2100004912), Fall 2026
      </div>
      <Input
        prefix="Series count"
        defaultValue={state.counter}
        width={20}
        type="number"
        onBlur={(evt) => {
          model.onValueChange(parseInt(evt.currentTarget.value, 10));
        }}
      />
    </div>
  );
}
