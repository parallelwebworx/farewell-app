import json
from channels.generic.websocket import AsyncWebsocketConsumer


class CardPresenceConsumer(AsyncWebsocketConsumer):
    async def connect(self):
        self.card_id = self.scope['url_route']['kwargs']['card_id']
        self.group_name = f'card_{self.card_id}'

        await self.channel_layer.group_add(self.group_name, self.channel_name)
        await self.accept()

        await self.channel_layer.group_send(
            self.group_name,
            {
                'type': 'presence_update',
                'user_name': 'Someone',
                'action': 'joined',
            }
        )

    async def disconnect(self, close_code):
        await self.channel_layer.group_send(
            self.group_name,
            {
                'type': 'presence_update',
                'user_name': 'Someone',
                'action': 'left',
            }
        )
        await self.channel_layer.group_discard(self.group_name, self.channel_name)

    async def receive(self, text_data):
        try:
            data = json.loads(text_data)
            msg_type = data.get('type')
            if msg_type == 'presence':
                await self.channel_layer.group_send(
                    self.group_name,
                    {
                        'type': 'presence_update',
                        'user_name': data.get('user_name', 'Someone'),
                        'action': data.get('action', 'joined'),
                    }
                )
        except (json.JSONDecodeError, KeyError):
            pass

    async def presence_update(self, event):
        await self.send(text_data=json.dumps({
            'type': 'presence_update',
            'user_name': event['user_name'],
            'action': event['action'],
        }))

    async def preview_update(self, event):
        await self.send(text_data=json.dumps({
            'type': 'preview_update',
            'card_id': event['card_id'],
            'contributions': event['contributions'],
        }))
