import re

updates = {
    "src/sections/SettingsSection.jsx": ("wp_dashboard.png", "wp_settings.png", "WordPress Settings General"),
    "src/sections/UsersSection.jsx": ("wp_dashboard.png", "wp_users.png", "WordPress Users Screen"),
    "src/sections/ToolsSection.jsx": ("wp_dashboard.png", "wp_tools.png", "WordPress Tools Screen"),
    "src/sections/WidgetsSection.jsx": ("elementor_editor.png", "elementor_widgets.png", "Elementor Widget Library"),
    "src/sections/ResponsiveSection.jsx": ("elementor_editor.png", "elementor_responsive.png", "Elementor Responsive Mode"),
    "src/sections/ThemeSetupSection.jsx": ("wp_themes.png", "theme_setup.png", "Install Hello Elementor Theme"),
    "src/sections/GlobalStylesSection.jsx": ("elementor_editor.png", "elementor_global_styles.png", "Elementor Global Settings"),
}

for filepath, (old_img, new_img, label) in updates.items():
    try:
        with open(filepath, 'r') as f:
            content = f.read()

        # Update the image filename
        if old_img in content:
             content = content.replace(old_img, new_img)
        # We also want to update the label if possible
        content = re.sub(r'label="[^"]+"', f'label="{label}"', content)

        with open(filepath, 'w') as f:
            f.write(content)
        print(f"Updated {filepath}")
    except Exception as e:
        print(f"Error updating {filepath}: {e}")

