import { EmbeddedScene, SceneFlexLayout, SceneFlexItem, PanelBuilders } from '@grafana/scenes';

export function helloWorldScene() {
  return new EmbeddedScene({
    body: new SceneFlexLayout({
      children: [
        new SceneFlexItem({
          width: '100%',
          height: 300,
          body: PanelBuilders.text()
            .setTitle('Arda Kaan Kayserlioğlu (2100004912) - Panel')
            .setOption('content', 'Developed by Arda Kaan Kayserlioğlu (2100004912), Fall 2026')
            .build(),
        }),
      ],
    }),
  });
}
