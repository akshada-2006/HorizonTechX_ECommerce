from django.contrib import admin
from .models import Product, Order, OrderItem

admin.site.register(Product)

@admin.register(Order)
class OrderAdmin(admin.ModelAdmin):
    list_display = ('id', 'user', 'full_name', 'total', 'status', 'created_at')
    list_editable = ('status',)

admin.site.register(OrderItem)