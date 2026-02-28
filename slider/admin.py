from adminsortable2.admin import SortableAdminMixin
from django.contrib import admin
from easy_thumbnails.files import get_thumbnailer
from .models import Slide


@admin.register(Slide)
class SlideAdmin(SortableAdminMixin, admin.ModelAdmin):
    list_display = ["order_thumbnail", "title", "image_path"]
    list_display_links = ["order_thumbnail", "title"]

    def order_thumbnail(self, obj):
        if obj.image:
            thumbnailer = get_thumbnailer(obj.image)
            thumbnail_options = {"size": (50, 50), "crop": True}
            try:
                thumb_url = thumbnailer.get_thumbnail(thumbnail_options).url
                return f'<img src="{thumb_url}" />'
            except Exception:
                return "Ошибка миниатюры"
        return "(нет фото)"

    order_thumbnail.short_description = "Фото"
    order_thumbnail.allow_tags = True
    order_thumbnail.admin_order_field = "order"

    def image_path(self, obj):
        return obj.image if obj.image else "-"

    image_path.short_description = "Файл"
