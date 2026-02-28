from django.db import models
from filer.fields.image import FilerImageField


class Slide(models.Model):

    order = models.PositiveIntegerField(
        default=0, blank=False, null=False, verbose_name="Порядок"
    )

    title = models.CharField(max_length=255, blank=True, verbose_name="Название")

    image = FilerImageField(
        on_delete=models.CASCADE,
        related_name="slide_images",
        verbose_name="Изображение",
        null=True,
        blank=False,
    )

    class Meta:
        ordering = ["order"]
        verbose_name = "Слайд"
        verbose_name_plural = "Слайды"

    def __str__(self):
        return self.title if self.title else f"Слайд {self.pk}"
